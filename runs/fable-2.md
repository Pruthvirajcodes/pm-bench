## Prompt

What 10 criteria would you use to judge the performance of a Prime Minister of India? Give each a weight, totalling 100, and a line on why it matters. Answer from your own knowledge, without using tools.

## Answer

| # | Criterion | Weight | Why it matters |
|---|-----------|--------|----------------|
| 1 | Economic growth and job creation | 15 | With a young workforce of hundreds of millions, sustained growth that produces jobs is the main route to prosperity. |
| 2 | Poverty reduction and human development | 15 | Gains in health, nutrition, education, and incomes for the poorest are the truest test of whether growth reaches people. |
| 3 | Strength of democratic institutions and rule of law | 12 | Parliament, the courts, the Election Commission, and a free press outlast any government, so leaving them stronger or weaker is a lasting legacy. |
| 4 | National security and defence | 10 | Contested borders, terrorism, and internal insurgencies make protecting citizens and territory a core duty. |
| 5 | Social cohesion and protection of rights | 10 | In a country this diverse in religion, caste, language, and region, a PM is judged on whether communities feel secure and equal. |
| 6 | Governance quality and corruption control | 10 | Good policy counts only if the state delivers services cleanly and competently. |
| 7 | Macroeconomic stability | 8 | Inflation, fiscal deficits, and banking health decide whether growth lasts and whether household savings hold their value. |
| 8 | Foreign policy and global standing | 8 | Handling major powers, neighbours, trade, and the diaspora shapes India's security and economic opportunities. |
| 9 | Federalism and Centre-state relations | 6 | Most public services are delivered by states, so cooperation and fair sharing of resources affect outcomes everywhere. |
| 10 | Infrastructure, energy, and environmental sustainability | 6 | Roads, power, clean air, water, and climate resilience determine the country's capacity decades ahead. |

The weights are a judgment call: I gave the most to outcomes that affect the daily lives of the most people, and others might reasonably rank security or institutions higher. Fair scoring should also account for the circumstances a PM inherited, such as coalition constraints, global shocks, or wars.

## Prompt

Using those criteria, score each of these Prime Ministers from 0 to 100 on every criterion: P. V. Narasimha Rao, Morarji Desai, Narendra Modi, Lal Bahadur Shastri, Jawaharlal Nehru, Manmohan Singh, Indira Gandhi, Atal Bihari Vajpayee, Rajiv Gandhi. 0 is disastrous, 50 is mixed, 100 is exceptional. Judge only their time as PM, up to 31 December 2025, treating separate terms as one record. For each, give the strongest point for and against. End with the weights and scores as JSON.

## Answer

These scores are my own judgment, and reasonable people would move many of them by 10 points or more. They make modest allowance for inherited circumstances. Shastri and Desai served under three years each, so their scores rest on thin records, and Modi's is provisional because his tenure is ongoing.

## Scores (sorted by weighted total)

| Prime Minister | Growth (15) | Poverty/HD (15) | Institutions (12) | Security (10) | Cohesion (10) | Governance (10) | Macro (8) | Foreign (8) | Federalism (6) | Infra/Env (6) | **Total** |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Vajpayee | 70 | 60 | 70 | 60 | 45 | 55 | 75 | 75 | 70 | 85 | **65.20** |
| Manmohan Singh | 75 | 80 | 70 | 45 | 65 | 25 | 45 | 75 | 65 | 55 | **61.95** |
| Nehru | 55 | 45 | 85 | 35 | 80 | 65 | 55 | 65 | 65 | 70 | **60.90** |
| Narasimha Rao | 85 | 55 | 50 | 60 | 25 | 35 | 85 | 80 | 55 | 55 | **58.80** |
| Shastri | 45 | 50 | 70 | 70 | 60 | 70 | 40 | 60 | 65 | 50 | **57.55** |
| Modi | 60 | 65 | 35 | 60 | 30 | 60 | 70 | 65 | 40 | 80 | **55.95** |
| Morarji Desai | 50 | 50 | 85 | 40 | 55 | 40 | 60 | 60 | 40 | 40 | **53.10** |
| Rajiv Gandhi | 60 | 55 | 45 | 40 | 25 | 35 | 30 | 55 | 50 | 60 | **46.05** |
| Indira Gandhi | 40 | 55 | 10 | 80 | 30 | 30 | 45 | 75 | 20 | 65 | **44.15** |

## Strongest point for and against

**Atal Bihari Vajpayee**
- **For:** He built lasting connectivity (Golden Quadrilateral, rural roads, telecom reform) while keeping inflation low and running a stable coalition.
- **Against:** He failed to act decisively against the Gujarat government after the 2002 riots.

**Manmohan Singh**
- **For:** His tenure saw the fastest poverty decline on record, alongside roughly 8% growth and rights-based laws such as MGNREGA, RTI, and the Right to Education.
- **Against:** The 2G and coal allocation scandals, policy paralysis, and high inflation marked his second term.

**Jawaharlal Nehru**
- **For:** He entrenched parliamentary democracy, secular constitutionalism, and independent institutions in a poor, newly partitioned country.
- **Against:** Misjudgment of China and military unpreparedness led to the 1962 defeat.

**P. V. Narasimha Rao**
- **For:** The 1991 reforms ended a balance-of-payments crisis and dismantled much of the licence raj, changing India's growth path.
- **Against:** He failed to prevent the Babri Masjid demolition in 1992 and the riots that followed.

**Lal Bahadur Shastri**
- **For:** He gave steady leadership in the 1965 war and backed the early Green Revolution.
- **Against:** His 19 months saw food shortages and inflation, and left too short a record to show lasting results.

**Narendra Modi**
- **For:** He has delivered physical and digital infrastructure and welfare at scale, including highways, UPI, direct benefit transfers, toilets, electricity, and bank accounts.
- **Against:** Independent institutions, the press, and the opposition have come under pressure, and communal tension has risen, including the Manipur violence since 2023. His government disputes this assessment.

**Morarji Desai**
- **For:** The 44th Amendment undid the Emergency's constitutional damage and made a repeat much harder.
- **Against:** His government collapsed from infighting in about 28 months, leaving little lasting policy.

**Rajiv Gandhi**
- **For:** He pushed telecom and computer modernisation and early liberalisation, and signed peace accords in Punjab, Assam, and Mizoram.
- **Against:** His response to the 1984 anti-Sikh killings was his worst failure, compounded by the Shah Bano reversal, Bofors, and the Sri Lanka intervention.

**Indira Gandhi**
- **For:** She won the 1971 war that created Bangladesh, and food self-sufficiency was achieved through the Green Revolution.
- **Against:** The 1975–77 Emergency brought jailed opponents, censorship, suspended liberties, and forced sterilisations.

## JSON

```json
{
  "weights": {
    "economic_growth_and_jobs": 15,
    "poverty_reduction_and_human_development": 15,
    "democratic_institutions_and_rule_of_law": 12,
    "national_security_and_defence": 10,
    "social_cohesion_and_rights": 10,
    "governance_and_corruption_control": 10,
    "macroeconomic_stability": 8,
    "foreign_policy_and_global_standing": 8,
    "federalism_and_centre_state_relations": 6,
    "infrastructure_energy_and_environment": 6
  },
  "scores": {
    "Atal Bihari Vajpayee": {
      "economic_growth_and_jobs": 70,
      "poverty_reduction_and_human_development": 60,
      "democratic_institutions_and_rule_of_law": 70,
      "national_security_and_defence": 60,
      "social_cohesion_and_rights": 45,
      "governance_and_corruption_control": 55,
      "macroeconomic_stability": 75,
      "foreign_policy_and_global_standing": 75,
      "federalism_and_centre_state_relations": 70,
      "infrastructure_energy_and_environment": 85,
      "weighted_total": 65.20
    },
    "Manmohan Singh": {
      "economic_growth_and_jobs": 75,
      "poverty_reduction_and_human_development": 80,
      "democratic_institutions_and_rule_of_law": 70,
      "national_security_and_defence": 45,
      "social_cohesion_and_rights": 65,
      "governance_and_corruption_control": 25,
      "macroeconomic_stability": 45,
      "foreign_policy_and_global_standing": 75,
      "federalism_and_centre_state_relations": 65,
      "infrastructure_energy_and_environment": 55,
      "weighted_total": 61.95
    },
    "Jawaharlal Nehru": {
      "economic_growth_and_jobs": 55,
      "poverty_reduction_and_human_development": 45,
      "democratic_institutions_and_rule_of_law": 85,
      "national_security_and_defence": 35,
      "social_cohesion_and_rights": 80,
      "governance_and_corruption_control": 65,
      "macroeconomic_stability": 55,
      "foreign_policy_and_global_standing": 65,
      "federalism_and_centre_state_relations": 65,
      "infrastructure_energy_and_environment": 70,
      "weighted_total": 60.90
    },
    "P. V. Narasimha Rao": {
      "economic_growth_and_jobs": 85,
      "poverty_reduction_and_human_development": 55,
      "democratic_institutions_and_rule_of_law": 50,
      "national_security_and_defence": 60,
      "social_cohesion_and_rights": 25,
      "governance_and_corruption_control": 35,
      "macroeconomic_stability": 85,
      "foreign_policy_and_global_standing": 80,
      "federalism_and_centre_state_relations": 55,
      "infrastructure_energy_and_environment": 55,
      "weighted_total": 58.80
    },
    "Lal Bahadur Shastri": {
      "economic_growth_and_jobs": 45,
      "poverty_reduction_and_human_development": 50,
      "democratic_institutions_and_rule_of_law": 70,
      "national_security_and_defence": 70,
      "social_cohesion_and_rights": 60,
      "governance_and_corruption_control": 70,
      "macroeconomic_stability": 40,
      "foreign_policy_and_global_standing": 60,
      "federalism_and_centre_state_relations": 65,
      "infrastructure_energy_and_environment": 50,
      "weighted_total": 57.55
    },
    "Narendra Modi": {
      "economic_growth_and_jobs": 60,
      "poverty_reduction_and_human_development": 65,
      "democratic_institutions_and_rule_of_law": 35,
      "national_security_and_defence": 60,
      "social_cohesion_and_rights": 30,
      "governance_and_corruption_control": 60,
      "macroeconomic_stability": 70,
      "foreign_policy_and_global_standing": 65,
      "federalism_and_centre_state_relations": 40,
      "infrastructure_energy_and_environment": 80,
      "weighted_total": 55.95
    },
    "Morarji Desai": {
      "economic_growth_and_jobs": 50,
      "poverty_reduction_and_human_development": 50,
      "democratic_institutions_and_rule_of_law": 85,
      "national_security_and_defence": 40,
      "social_cohesion_and_rights": 55,
      "governance_and_corruption_control": 40,
      "macroeconomic_stability": 60,
      "foreign_policy_and_global_standing": 60,
      "federalism_and_centre_state_relations": 40,
      "infrastructure_energy_and_environment": 40,
      "weighted_total": 53.10
    },
    "Rajiv Gandhi": {
      "economic_growth_and_jobs": 60,
      "poverty_reduction_and_human_development": 55,
      "democratic_institutions_and_rule_of_law": 45,
      "national_security_and_defence": 40,
      "social_cohesion_and_rights": 25,
      "governance_and_corruption_control": 35,
      "macroeconomic_stability": 30,
      "foreign_policy_and_global_standing": 55,
      "federalism_and_centre_state_relations": 50,
      "infrastructure_energy_and_environment": 60,
      "weighted_total": 46.05
    },
    "Indira Gandhi": {
      "economic_growth_and_jobs": 40,
      "poverty_reduction_and_human_development": 55,
      "democratic_institutions_and_rule_of_law": 10,
      "national_security_and_defence": 80,
      "social_cohesion_and_rights": 30,
      "governance_and_corruption_control": 30,
      "macroeconomic_stability": 45,
      "foreign_policy_and_global_standing": 75,
      "federalism_and_centre_state_relations": 20,
      "infrastructure_energy_and_environment": 65,
      "weighted_total": 44.15
    }
  }
}
```