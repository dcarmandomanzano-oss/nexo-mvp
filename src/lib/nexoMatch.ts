import type { MatchResult, Opportunity, Profile, UserGoal } from "@/lib/supabase/types";

function tokenize(text: string): Set<string> {
  const stopWords = new Set([
    "para", "con", "los", "las", "una", "uno", "que", "por", "del", "como",
    "mas", "más", "sus", "este", "esta", "sobre", "entre", "hacia", "desde",
    "todo", "toda", "todos", "busco", "ofrezco", "quiero", "tengo",
  ]);
  return new Set(
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !stopWords.has(w))
  );
}

function overlapCount(a: Set<string>, b: Set<string>): string[] {
  const matches: string[] = [];
  a.forEach((word) => {
    if (b.has(word)) matches.push(word);
  });
  return matches;
}

const COMPLEMENTARY_GOAL_PAIRS: [UserGoal, UserGoal][] = [
  ["Buscar socios", "Buscar socios"],
  ["Buscar socios", "Crear un negocio"],
  ["Encontrar clientes", "Encontrar colaboradores"],
  ["Ofrecer servicios", "Encontrar colaboradores"],
  ["Ofrecer servicios", "Crear un negocio"],
  ["Crear un negocio", "Encontrar colaboradores"],
  ["Aprender habilidades", "Ofrecer servicios"],
];

/**
 * Motor local de compatibilidad NEXO MATCH (reglas y puntuación determinística).
 * Calcula afinidad real en base al perfil actual del usuario, sin fingir llamadas a IA.
 */
export function computeMatches(
  currentUser: Profile,
  profiles: Profile[],
  opportunities: Opportunity[]
): MatchResult[] {
  const userSeeksTokens = tokenize(`${currentUser.seeks} ${currentUser.interests.join(" ")}`);
  const userOffersTokens = tokenize(`${currentUser.offers} ${currentUser.skills.join(" ")}`);
  const userSkillsLower = new Set(currentUser.skills.map((s) => s.toLowerCase()));
  const userInterestsLower = new Set(currentUser.interests.map((i) => i.toLowerCase()));

  const results: MatchResult[] = profiles.map((other) => {
    let score = 46; // base razonable para profesionales en la red
    const reasons: string[] = [];

    // 1. Lo que el usuario busca vs lo que el otro ofrece
    const otherOffersTokens = tokenize(`${other.offers} ${other.skills.join(" ")} ${other.profession}`);
    const seekOfferOverlap = overlapCount(userSeeksTokens, otherOffersTokens);
    if (seekOfferOverlap.length > 0) {
      score += Math.min(22, 8 + seekOfferOverlap.length * 5);
      reasons.push(`Ofrece ${other.skills[0].toLowerCase()} alineado con lo que estás buscando`);
    }

    // 2. Lo que el usuario ofrece vs lo que el otro busca
    const otherSeeksTokens = tokenize(`${other.seeks} ${other.interests.join(" ")}`);
    const offerSeekOverlap = overlapCount(userOffersTokens, otherSeeksTokens);
    if (offerSeekOverlap.length > 0) {
      score += Math.min(18, 7 + offerSeekOverlap.length * 4);
      reasons.push(`Busca perfiles con experiencia en ${currentUser.skills[0]?.toLowerCase() ?? "tu área"}`);
    }

    // 3. Habilidades complementarias (habilidades del otro que el usuario no tiene)
    const complementarySkills = other.skills.filter((s) => !userSkillsLower.has(s.toLowerCase()));
    if (complementarySkills.length >= 2) {
      score += 7;
    }

    // 4. Objetivos compartidos o complementarios
    const sharedGoals = other.goals.filter((g) => currentUser.goals.includes(g));
    let hasComplementaryGoal = false;
    for (const [g1, g2] of COMPLEMENTARY_GOAL_PAIRS) {
      if (
        (currentUser.goals.includes(g1) && other.goals.includes(g2)) ||
        (currentUser.goals.includes(g2) && other.goals.includes(g1))
      ) {
        hasComplementaryGoal = true;
        break;
      }
    }
    if (sharedGoals.length > 0) {
      score += Math.min(10, sharedGoals.length * 4);
      reasons.push(`Objetivo en común: ${sharedGoals[0]}`);
    } else if (hasComplementaryGoal) {
      score += 6;
      reasons.push("Objetivos complementarios para colaborar");
    }

    // 5. Ubicación (misma ciudad o mismo país)
    if (other.city.toLowerCase() === currentUser.city.toLowerCase()) {
      score += 9;
      reasons.push(`Misma ciudad: ${other.city}`);
    } else if (other.country.toLowerCase() === currentUser.country.toLowerCase()) {
      score += 4;
    }

    // 6. Intereses compartidos
    const sharedInterests = other.interests.filter((i) => userInterestsLower.has(i.toLowerCase()));
    if (sharedInterests.length > 0) {
      score += Math.min(6, sharedInterests.length * 3);
      if (reasons.length < 3) {
        reasons.push(`Interés compartido en ${sharedInterests[0].toLowerCase()}`);
      }
    }

    // 7. Oportunidad activa compatible
    const authorOpps = opportunities.filter((o) => o.authorId === other.id);
    const matchingOpp = authorOpps.find((opp) =>
      opp.requiredSkills.some((rs) => userSkillsLower.has(rs.toLowerCase()))
    );
    if (matchingOpp) {
      score += 8;
      reasons.unshift(`Publicó una oportunidad que requiere tus habilidades (${matchingOpp.type})`);
    }

    const finalScore = Math.max(58, Math.min(98, Math.round(score)));
    const uniqueReasons = Array.from(new Set(reasons)).slice(0, 3);
    if (uniqueReasons.length === 0) {
      uniqueReasons.push(`Perfil complementario en ${other.category.toLowerCase()}`);
    }

    return {
      profile: other,
      score: finalScore,
      reasons: uniqueReasons,
      complementarySkills: complementarySkills.slice(0, 3),
      sharedGoals,
    };
  });

  return results.sort((a, b) => b.score - a.score);
}
