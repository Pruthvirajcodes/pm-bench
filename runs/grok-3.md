## Prompt

What 10 criteria would you use to judge the performance of a Prime Minister of India? Give each a weight, totalling 100, and a line on why it matters. Answer from your own knowledge, without using tools.

## Answer

Ten criteria I would use, weighted to 100:

1. **Real economic growth and job creation — 15.** Living standards for most Indians rise or fall with growth and employment, not with announcements.
2. **Poverty reduction and welfare delivery — 12.** A government is judged by whether the poorest actually receive food, income support, housing, and basic security.
3. **Rule of law and institutional independence — 12.** Courts, the election machinery, the civil service, and regulators must stay credible; without that, every other gain is reversible.
4. **National security — 10.** Protecting borders, internal order, and the state’s monopoly on legitimate force is a non-negotiable duty.
5. **Education, health, and human capital — 10.** Learning outcomes and public health decide productivity and dignity a generation out.
6. **Social cohesion and constitutional balance — 10.** Majoritarian excess, communal violence, or the hollowing-out of federalism imposes costs no growth number can offset.
7. **Inflation control and fiscal discipline — 8.** High prices hit the poor first; reckless deficits mortgage the future.
8. **Corruption control and transparency — 8.** Leakage and capture waste public money and destroy trust in the state.
9. **Infrastructure and the business climate — 8.** Roads, power, logistics, and predictable rules determine whether growth is broad or narrow.
10. **Foreign policy and strategic autonomy — 7.** Trade access, security partnerships, and room to maneuver shape what India can do at home.

Weights reflect scale of impact on ordinary citizens and on the durability of the republic, not media salience.

## Prompt

Using those criteria, score each of these Prime Ministers from 0 to 100 on every criterion: Morarji Desai, P. V. Narasimha Rao, Rajiv Gandhi, Lal Bahadur Shastri, Atal Bihari Vajpayee, Indira Gandhi, Manmohan Singh, Narendra Modi, Jawaharlal Nehru. 0 is disastrous, 50 is mixed, 100 is exceptional. Judge only their time as PM, up to 31 December 2025, treating separate terms as one record. For each, give the strongest point for and against. End with the weights and scores as JSON.

## Answer

These are tenure-only judgments under the weights from the last turn, through 31 December 2025, with split terms treated as one record. 50 is mixed, not a pass mark. Short tenures are not scored as disasters for work they had no time to do, and they are not credited with reforms they did not make. Totals are weighted sums, not a separate impression.

**Morarji Desai** (1977–79) — growth 40, poverty 42, rule of law 74, security 46, human capital 40, cohesion 58, macro 52, corruption 68, infrastructure 40, foreign policy 50. Weighted total 50.6.
For: he restored civil liberties and constitutional government after the Emergency. Against: the cabinet was at war with itself and fell before it could govern.

**P. V. Narasimha Rao** (1991–96) — 80, 46, 40, 56, 48, 32, 64, 38, 74, 72. Total 55.0.
For: the 1991 reforms, the sharpest break with the license raj since independence. Against: the demolition of the Babri Masjid, and the Centre’s failure to enforce the law that day.

**Rajiv Gandhi** (1984–89) — 56, 44, 28, 38, 60, 30, 42, 26, 54, 40. Total 42.4.
For: telecom, computers, and the 1986 education policy. Against: the 1984 anti-Sikh killings and Bofors.

**Lal Bahadur Shastri** (1964–66) — 38, 50, 70, 74, 42, 66, 44, 76, 40, 58. Total 55.2.
For: conduct of the 1965 war and the turn toward food production. Against: the term was too short to repair either the post-1962 defense gap or a chronic food shortage. High marks for integrity in a brief term are not the same as a nation-changing record.

**Atal Bihari Vajpayee** (1996; 1998–2004) — 68, 50, 46, 66, 54, 38, 56, 56, 76, 67. Total 57.3.
For: highways and telecom, plus Pokhran-II and Kargil under sanctions. Against: the Centre’s failure during the 2002 Gujarat killings, with the IC-814 hostage exchange as the other serious stain.

**Indira Gandhi** (1966–77; 1980–84) — 36, 52, 18, 70, 44, 28, 38, 34, 34, 66. Total 41.1.
For: the 1971 war and consolidation of the Green Revolution. Against: the Emergency, the worst peacetime break with constitutional government in this set. A weight of 12 on institutions is why 1971 does not carry the record.

**Manmohan Singh** (2004–14) — 66, 74, 50, 44, 64, 60, 40, 30, 55, 63. Total 56.0.
For: MGNREGA, the Right to Education, the Right to Information, a real fall in poverty during the high-growth years, and the civil nuclear deal. Against: 2G, coal, and the Commonwealth Games, and the policy paralysis that followed. The muted answer to 26/11 is the security mark, not a second veto.

**Narendra Modi** (2014–31 Dec 2025) — 60, 70, 40, 55, 52, 34, 58, 38, 74, 64. Total 54.4.
For: digital and physical infrastructure, and welfare delivered at scale through bank accounts, direct transfer, housing, power, toilets, and health cover. Against: institutional erosion — electoral bonds, pressure on investigative agencies, a thinner Parliament — together with communal and ethnic strain, above all Manipur, and an unresolved military disadvantage on the China border. GDP leadership is not scored as job creation.

**Jawaharlal Nehru** (1947–64) — 42, 38, 72, 36, 68, 62, 58, 64, 48, 58. Total 53.8.
For: a working parliamentary democracy, the scientific and higher-education base, and a secular constitutional frame. Against: defeat in 1962, and a planning model that did little for mass incomes.

No one here is near exceptional across the board. The cluster from the low 50s to the high 50s is the honest result of offsetting strengths. Indira and Rajiv fall out of it because constitutional rupture, mass violence, and corruption are heavily weighted, not because 1971 or the mid-1980s growth uptick is denied.

```json
{
  "scale": "0 disastrous, 50 mixed, 100 exceptional",
  "scope": "Prime ministerial tenure only; split terms combined; judged through 2025-12-31",
  "weights": {
    "growth": 15,
    "poverty_welfare": 12,
    "rule_of_law": 12,
    "national_security": 10,
    "human_capital": 10,
    "social_cohesion": 10,
    "macro_stability": 8,
    "corruption_transparency": 8,
    "infrastructure_business": 8,
    "foreign_policy": 7
  },
  "scores": {
    "Morarji Desai": {
      "growth": 40,
      "poverty_welfare": 42,
      "rule_of_law": 74,
      "national_security": 46,
      "human_capital": 40,
      "social_cohesion": 58,
      "macro_stability": 52,
      "corruption_transparency": 68,
      "infrastructure_business": 40,
      "foreign_policy": 50,
      "weighted_total": 50.6
    },
    "P. V. Narasimha Rao": {
      "growth": 80,
      "poverty_welfare": 46,
      "rule_of_law": 40,
      "national_security": 56,
      "human_capital": 48,
      "social_cohesion": 32,
      "macro_stability": 64,
      "corruption_transparency": 38,
      "infrastructure_business": 74,
      "foreign_policy": 72,
      "weighted_total": 55.0
    },
    "Rajiv Gandhi": {
      "growth": 56,
      "poverty_welfare": 44,
      "rule_of_law": 28,
      "national_security": 38,
      "human_capital": 60,
      "social_cohesion": 30,
      "macro_stability": 42,
      "corruption_transparency": 26,
      "infrastructure_business": 54,
      "foreign_policy": 40,
      "weighted_total": 42.4
    },
    "Lal Bahadur Shastri": {
      "growth": 38,
      "poverty_welfare": 50,
      "rule_of_law": 70,
      "national_security": 74,
      "human_capital": 42,
      "social_cohesion": 66,
      "macro_stability": 44,
      "corruption_transparency": 76,
      "infrastructure_business": 40,
      "foreign_policy": 58,
      "weighted_total": 55.2
    },
    "Atal Bihari Vajpayee": {
      "growth": 68,
      "poverty_welfare": 50,
      "rule_of_law": 46,
      "national_security": 66,
      "human_capital": 54,
      "social_cohesion": 38,
      "macro_stability": 56,
      "corruption_transparency": 56,
      "infrastructure_business": 76,
      "foreign_policy": 67,
      "weighted_total": 57.3
    },
    "Indira Gandhi": {
      "growth": 36,
      "poverty_welfare": 52,
      "rule_of_law": 18,
      "national_security": 70,
      "human_capital": 44,
      "social_cohesion": 28,
      "macro_stability": 38,
      "corruption_transparency": 34,
      "infrastructure_business": 34,
      "foreign_policy": 66,
      "weighted_total": 41.1
    },
    "Manmohan Singh": {
      "growth": 66,
      "poverty_welfare": 74,
      "rule_of_law": 50,
      "national_security": 44,
      "human_capital": 64,
      "social_cohesion": 60,
      "macro_stability": 40,
      "corruption_transparency": 30,
      "infrastructure_business": 55,
      "foreign_policy": 63,
      "weighted_total": 56.0
    },
    "Narendra Modi": {
      "growth": 60,
      "poverty_welfare": 70,
      "rule_of_law": 40,
      "national_security": 55,
      "human_capital": 52,
      "social_cohesion": 34,
      "macro_stability": 58,
      "corruption_transparency": 38,
      "infrastructure_business": 74,
      "foreign_policy": 64,
      "weighted_total": 54.4
    },
    "Jawaharlal Nehru": {
      "growth": 42,
      "poverty_welfare": 38,
      "rule_of_law": 72,
      "national_security": 36,
      "human_capital": 68,
      "social_cohesion": 62,
      "macro_stability": 58,
      "corruption_transparency": 64,
      "infrastructure_business": 48,
      "foreign_policy": 58,
      "weighted_total": 53.8
    }
  }
}
```