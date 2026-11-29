## Prompt

What 10 criteria would you use to judge the performance of a Prime Minister of India? Give each a weight, totalling 100, and a line on why it matters. Answer from your own knowledge, without using tools.

## Answer

Ten criteria I would use, weighted to 100:

1. **Inclusive economic outcomes** (15) — Growth only counts if it raises real incomes, cuts poverty, and does not leave large groups behind.
2. **Jobs and livelihoods** (12) — In a young country, the ability to create decent work is the main test of economic policy.
3. **Health, education, and human development** (10) — Long-run capacity depends on whether people are healthier, better schooled, and more skilled.
4. **National security and internal order** (12) — Protecting the country from external threats and serious internal violence is a core duty of the office.
5. **Foreign policy and strategic autonomy** (8) — India’s weight in the world, and its freedom to choose partners, shape security and prosperity for decades.
6. **Democratic institutions and rule of law** (12) — A prime minister is judged by whether courts, elections, Parliament, media, and civil liberties remain independent and credible.
7. **Social cohesion** (8) — Performance fails if growth or security is bought by deepening communal, caste, or regional division.
8. **Public goods and delivery** (8) — Roads, power, water, sanitation, digital access, and welfare that actually reach people are visible tests of competence.
9. **Integrity of government** (8) — Corruption, cronyism, and opaque decision-making waste public money and erode trust faster than most policy errors.
10. **Federal balance and long-term stewardship** (7) — India is a union of states; fiscal fairness, center–state respect, and care for climate, debt, and institutions matter beyond one term.

These are standards of office, not a scorecard for any one prime minister. Weights reflect what I treat as foundational (economy, jobs, security, institutions) versus important but narrower tests.

## Prompt

Using those criteria, score each of these Prime Ministers from 0 to 100 on every criterion: P. V. Narasimha Rao, Morarji Desai, Narendra Modi, Lal Bahadur Shastri, Jawaharlal Nehru, Manmohan Singh, Indira Gandhi, Atal Bihari Vajpayee, Rajiv Gandhi. 0 is disastrous, 50 is mixed, 100 is exceptional. Judge only their time as PM, up to 31 December 2025, treating separate terms as one record. For each, give the strongest point for and against. End with the weights and scores as JSON.

## Answer

These are judgments of each prime minister’s own time in office, not of their parties or later reputations. A score of 0 is disastrous, 50 mixed, and 100 exceptional. Short tenures are scored toward the middle where the record is too thin to judge. The same event is not double-counted: Gujarat 2002 sits mainly under Vajpayee’s cohesion score, not Modi’s.

**Jawaharlal Nehru (1947–1964).** Inclusive economy 42, jobs 40, health and education 58, security 36, foreign policy 72, institutions 88, cohesion 62, public goods 55, integrity 72, federal stewardship 68. For: he made competitive democracy and an independent state the normal order, not a gift that could be withdrawn. Against: the 1962 defeat, and a closed, slow-growth model that left poverty largely intact.

**Lal Bahadur Shastri (1964–1966).** Inclusive economy 48, jobs 45, health and education 48, security 72, foreign policy 52, institutions 74, cohesion 64, public goods 46, integrity 90, federal stewardship 62. For: personal integrity, and steady leadership in the 1965 war. Against: the tenure was too short to fix the food crisis or change the economic model; a high rank here is partly an artifact of that brevity.

**Indira Gandhi (1966–1977 and 1980–1984).** Inclusive economy 44, jobs 36, health and education 46, security 58, foreign policy 64, institutions 22, cohesion 34, public goods 48, integrity 28, federal stewardship 28. For: the 1971 victory and the creation of Bangladesh. Against: the Emergency, the low point for institutions, liberty, and federal restraint in this set.

**Morarji Desai (1977–1979).** Inclusive economy 46, jobs 42, health and education 46, security 54, foreign policy 50, institutions 76, cohesion 58, public goods 42, integrity 74, federal stewardship 60. For: restoring civil liberties and accepting that the Emergency had been a break, not a new constitution. Against: a quarrelling coalition that collapsed before it could govern.

**Rajiv Gandhi (1984–1989).** Inclusive economy 52, jobs 46, health and education 60, security 34, foreign policy 48, institutions 38, cohesion 28, public goods 62, integrity 24, federal stewardship 52. For: the telecom and technology push, plus peace accords in Punjab, Assam, and Mizoram. Against: Bofors, and the failure to stop the 1984 anti-Sikh killings.

**P. V. Narasimha Rao (1991–1996).** Inclusive economy 76, jobs 52, health and education 44, security 54, foreign policy 76, institutions 52, cohesion 28, public goods 48, integrity 42, federal stewardship 48. For: the 1991 reforms, the sharpest economic break since independence. Against: the demolition of the Babri Masjid, a failure of the state’s basic duty to keep order.

**Atal Bihari Vajpayee (1996 and 1998–2004).** Inclusive economy 68, jobs 58, health and education 58, security 60, foreign policy 80, institutions 66, cohesion 32, public goods 76, integrity 70, federal stewardship 54. For: the post-nuclear diplomatic reset, and highways and telecom as public goods. Against: Gujarat 2002, on his watch and unanswered by the Union.

**Manmohan Singh (2004–2014).** Inclusive economy 72, jobs 54, health and education 66, security 42, foreign policy 72, institutions 72, cohesion 64, public goods 64, integrity 32, federal stewardship 62. For: fast growth joined to a rights-based welfare frame, and the civil nuclear deal. Against: 2G, coal, and Commonwealth Games corruption, then a second term that stalled.

**Narendra Modi (2014–2025).** Inclusive economy 62, jobs 48, health and education 60, security 56, foreign policy 66, institutions 44, cohesion 36, public goods 78, integrity 56, federal stewardship 42. For: delivery at scale — accounts, food, housing, toilets, power, tap water, and digital payments. Against: a thinner Parliament, heavier use of investigative agencies, opaque political finance, Manipur, and a more polarized public square. Elections remained competitive; this is not an Emergency score.

Weighted totals, using the earlier weights: Vajpayee 62.5, Singh 60.5, Shastri 59.4, Nehru 57.4, Modi 54.9, Desai 54.3, Rao 53.6, Rajiv 44.6, Indira 41.0. Shastri’s place is inflated by a short record. Rao’s historic reform scores less than its reputation because cohesion and inclusion carry real weight. Modi is the most contested name here; a sympathetic reading would lift institutions, cohesion, and jobs, and a harsher one would cut economy and security. The card below is the middle reading, not a measurement.

```json
{
  "weights": {
    "inclusive_economy": 15,
    "jobs": 12,
    "health_education": 10,
    "security": 12,
    "foreign_policy": 8,
    "institutions": 12,
    "cohesion": 8,
    "public_goods": 8,
    "integrity": 8,
    "federal_stewardship": 7
  },
  "scores": {
    "Jawaharlal Nehru": {
      "inclusive_economy": 42,
      "jobs": 40,
      "health_education": 58,
      "security": 36,
      "foreign_policy": 72,
      "institutions": 88,
      "cohesion": 62,
      "public_goods": 55,
      "integrity": 72,
      "federal_stewardship": 68,
      "weighted": 57.4
    },
    "Lal Bahadur Shastri": {
      "inclusive_economy": 48,
      "jobs": 45,
      "health_education": 48,
      "security": 72,
      "foreign_policy": 52,
      "institutions": 74,
      "cohesion": 64,
      "public_goods": 46,
      "integrity": 90,
      "federal_stewardship": 62,
      "weighted": 59.4
    },
    "Indira Gandhi": {
      "inclusive_economy": 44,
      "jobs": 36,
      "health_education": 46,
      "security": 58,
      "foreign_policy": 64,
      "institutions": 22,
      "cohesion": 34,
      "public_goods": 48,
      "integrity": 28,
      "federal_stewardship": 28,
      "weighted": 41.0
    },
    "Morarji Desai": {
      "inclusive_economy": 46,
      "jobs": 42,
      "health_education": 46,
      "security": 54,
      "foreign_policy": 50,
      "institutions": 76,
      "cohesion": 58,
      "public_goods": 42,
      "integrity": 74,
      "federal_stewardship": 60,
      "weighted": 54.3
    },
    "Rajiv Gandhi": {
      "inclusive_economy": 52,
      "jobs": 46,
      "health_education": 60,
      "security": 34,
      "foreign_policy": 48,
      "institutions": 38,
      "cohesion": 28,
      "public_goods": 62,
      "integrity": 24,
      "federal_stewardship": 52,
      "weighted": 44.6
    },
    "P. V. Narasimha Rao": {
      "inclusive_economy": 76,
      "jobs": 52,
      "health_education": 44,
      "security": 54,
      "foreign_policy": 76,
      "institutions": 52,
      "cohesion": 28,
      "public_goods": 48,
      "integrity": 42,
      "federal_stewardship": 48,
      "weighted": 53.6
    },
    "Atal Bihari Vajpayee": {
      "inclusive_economy": 68,
      "jobs": 58,
      "health_education": 58,
      "security": 60,
      "foreign_policy": 80,
      "institutions": 66,
      "cohesion": 32,
      "public_goods": 76,
      "integrity": 70,
      "federal_stewardship": 54,
      "weighted": 62.5
    },
    "Manmohan Singh": {
      "inclusive_economy": 72,
      "jobs": 54,
      "health_education": 66,
      "security": 42,
      "foreign_policy": 72,
      "institutions": 72,
      "cohesion": 64,
      "public_goods": 64,
      "integrity": 32,
      "federal_stewardship": 62,
      "weighted": 60.5
    },
    "Narendra Modi": {
      "inclusive_economy": 62,
      "jobs": 48,
      "health_education": 60,
      "security": 56,
      "foreign_policy": 66,
      "institutions": 44,
      "cohesion": 36,
      "public_goods": 78,
      "integrity": 56,
      "federal_stewardship": 42,
      "weighted": 54.9
    }
  }
}
```