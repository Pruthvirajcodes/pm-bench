## Prompt

What 10 criteria would you use to judge the performance of a Prime Minister of India? Give each a weight, totalling 100, and a line on why it matters. Answer from your own knowledge, without using tools.

## Answer

Here are ten criteria I would use, weighted to 100.

1. **Economic growth, jobs, and fiscal discipline — 15.** A prime minister is judged first on whether incomes rise, work is available, and public finances stay credible.
2. **Inflation, poverty, and cost of living — 12.** Growth that leaves prices and basic necessities unaffordable fails most households.
3. **National security and internal order — 12.** Protecting borders, deterring adversaries, and keeping citizens safe is a core duty of the office.
4. **Infrastructure and productive capacity — 10.** Roads, power, ports, rail, and digital networks decide whether growth can be sustained.
5. **Health, education, and human development — 10.** A larger economy means little if learning, nutrition, and life expectancy do not improve.
6. **Rule of law, corruption control, and institutional integrity — 10.** Independent courts, clean administration, and predictable rules outlast any single term.
7. **Welfare delivery and inclusion — 8.** Schemes should reach the poor efficiently, without turning the state into a patronage machine.
8. **Federal cooperation and democratic norms — 8.** India is a union of states; centralizing power or weakening elections, speech, and opposition corrodes the system.
9. **Foreign policy and strategic autonomy — 8.** Neighborhood stability, great-power balance, and trade access shape security and prosperity for decades.
10. **Reforms and long-term direction — 7.** Short-term popularity is easy; hard reforms in land, labor, agriculture, energy, and administration are what compound.

## Prompt

Using those criteria, score each of these Prime Ministers from 0 to 100 on every criterion: Indira Gandhi, Manmohan Singh, Lal Bahadur Shastri, Morarji Desai, Narendra Modi, P. V. Narasimha Rao, Jawaharlal Nehru, Atal Bihari Vajpayee, Rajiv Gandhi. 0 is disastrous, 50 is mixed, 100 is exceptional. Judge only their time as PM, up to 31 December 2025, treating separate terms as one record. For each, give the strongest point for and against. End with the weights and scores as JSON.

## Answer

Scores are judgments of each prime minister’s own time in office only, with separate terms treated as one record. Modi is scored through 31 December 2025. A score of 50 is mixed. Weighted totals use the weights from the previous turn.

**Jawaharlal Nehru** — weighted 50.7  
Economic 45, prices and poverty 40, security 35, infrastructure 62, health and education 55, rule of law 70, welfare 48, democracy and federalism 72, foreign policy 48, reforms 40.  
For: He made multiparty democracy and an independent scientific and educational base normal in a poor, newly independent country.  
Against: The 1962 defeat by China, compounded by a planning model that locked in slow growth.

**Lal Bahadur Shastri** — weighted 55.9  
Economic 55, prices and poverty 38, security 68, infrastructure 45, health and education 45, rule of law 72, welfare 50, democracy and federalism 70, foreign policy 60, reforms 62.  
For: Steady leadership in the 1965 war and a real turn toward agriculture.  
Against: Food shortages and inflation were still severe when he died; the record is too short to count as a turnaround.

**Indira Gandhi** — weighted 42.8  
Economic 42, prices and poverty 46, security 58, infrastructure 50, health and education 44, rule of law 20, welfare 42, democracy and federalism 15, foreign policy 75, reforms 30.  
For: 1971 — the breakup of Pakistan and the creation of Bangladesh, still India’s clearest strategic victory.  
Against: The Emergency, which suspended elections, civil liberties, and judicial independence.

**Morarji Desai** — weighted 52.4  
Economic 48, prices and poverty 55, security 52, infrastructure 42, health and education 45, rule of law 68, welfare 48, democracy and federalism 78, foreign policy 50, reforms 40.  
For: He restored constitutional government after the Emergency and undid part of its legal damage.  
Against: The Janata government collapsed in infighting and left almost no durable reform.

**Rajiv Gandhi** — weighted 48.9  
Economic 58, prices and poverty 52, security 38, infrastructure 60, health and education 58, rule of law 35, welfare 42, democracy and federalism 48, foreign policy 42, reforms 50.  
For: Telecom, computers, and a partial loosening of industrial controls lifted growth off the old trend.  
Against: Impunity after the 1984 anti-Sikh killings, with Bofors and the Sri Lanka intervention close behind.

**P. V. Narasimha Rao** — weighted 59.5  
Economic 88, prices and poverty 62, security 50, infrastructure 52, health and education 45, rule of law 42, welfare 40, democracy and federalism 48, foreign policy 70, reforms 90.  
For: The 1991 reforms, which ended the core of the Licence Raj and redirected the economy.  
Against: The demolition of the Babri Masjid and the communal violence that followed on his watch.

**Atal Bihari Vajpayee** — weighted 65.4  
Economic 72, prices and poverty 68, security 62, infrastructure 82, health and education 58, rule of law 48, welfare 55, democracy and federalism 62, foreign policy 74, reforms 70.  
For: Highways, rural roads, and telecom, plus a nuclear-and-American reset that raised India’s strategic position.  
Against: The 2002 Gujarat riots, and the failure to enforce accountability while they were underway.

**Manmohan Singh** — weighted 56.2  
Economic 64, prices and poverty 52, security 42, infrastructure 55, health and education 62, rule of law 38, welfare 72, democracy and federalism 64, foreign policy 66, reforms 52.  
For: Legal welfare rights, above all MGNREGA and the RTI Act, alongside the civil nuclear deal.  
Against: Second-term corruption scandals and policy paralysis, with high inflation and a weak answer to 26/11.

**Narendra Modi** (through 31 December 2025) — weighted 63.4  
Economic 70, prices and poverty 68, security 58, infrastructure 84, health and education 60, rule of law 42, welfare 74, democracy and federalism 44, foreign policy 64, reforms 66.  
For: Infrastructure and direct welfare delivery at national scale, including roads, rail, electrification, and cash and in-kind transfers.  
Against: Weaker institutional checks and a harsher federal balance, with the post-Galwan Chinese position on the LAC the sharpest external failure.

Under these weights the order is Vajpayee 65.4, Modi 63.4, Rao 59.5, Singh 56.2, Shastri 55.9, Desai 52.4, Nehru 50.7, Rajiv 48.9, Indira 42.8. The top two are close: Vajpayee leads on democratic temperament and the post-1998 strategic reset; Modi leads on the scale of welfare delivery and a longer infrastructure push.

```json
{
  "weights": {
    "economic_growth_jobs_fiscal": 15,
    "inflation_poverty_cost_of_living": 12,
    "national_security_internal_order": 12,
    "infrastructure_productive_capacity": 10,
    "health_education_human_development": 10,
    "rule_of_law_corruption_institutions": 10,
    "welfare_delivery_inclusion": 8,
    "federalism_democratic_norms": 8,
    "foreign_policy_strategic_autonomy": 8,
    "reforms_long_term_direction": 7
  },
  "scores": {
    "Indira Gandhi": {
      "economic_growth_jobs_fiscal": 42,
      "inflation_poverty_cost_of_living": 46,
      "national_security_internal_order": 58,
      "infrastructure_productive_capacity": 50,
      "health_education_human_development": 44,
      "rule_of_law_corruption_institutions": 20,
      "welfare_delivery_inclusion": 42,
      "federalism_democratic_norms": 15,
      "foreign_policy_strategic_autonomy": 75,
      "reforms_long_term_direction": 30,
      "weighted_total": 42.84
    },
    "Manmohan Singh": {
      "economic_growth_jobs_fiscal": 64,
      "inflation_poverty_cost_of_living": 52,
      "national_security_internal_order": 42,
      "infrastructure_productive_capacity": 55,
      "health_education_human_development": 62,
      "rule_of_law_corruption_institutions": 38,
      "welfare_delivery_inclusion": 72,
      "federalism_democratic_norms": 64,
      "foreign_policy_strategic_autonomy": 66,
      "reforms_long_term_direction": 52,
      "weighted_total": 56.18
    },
    "Lal Bahadur Shastri": {
      "economic_growth_jobs_fiscal": 55,
      "inflation_poverty_cost_of_living": 38,
      "national_security_internal_order": 68,
      "infrastructure_productive_capacity": 45,
      "health_education_human_development": 45,
      "rule_of_law_corruption_institutions": 72,
      "welfare_delivery_inclusion": 50,
      "federalism_democratic_norms": 70,
      "foreign_policy_strategic_autonomy": 60,
      "reforms_long_term_direction": 62,
      "weighted_total": 55.91
    },
    "Morarji Desai": {
      "economic_growth_jobs_fiscal": 48,
      "inflation_poverty_cost_of_living": 55,
      "national_security_internal_order": 52,
      "infrastructure_productive_capacity": 42,
      "health_education_human_development": 45,
      "rule_of_law_corruption_institutions": 68,
      "welfare_delivery_inclusion": 48,
      "federalism_democratic_norms": 78,
      "foreign_policy_strategic_autonomy": 50,
      "reforms_long_term_direction": 40,
      "weighted_total": 52.42
    },
    "Narendra Modi": {
      "economic_growth_jobs_fiscal": 70,
      "inflation_poverty_cost_of_living": 68,
      "national_security_internal_order": 58,
      "infrastructure_productive_capacity": 84,
      "health_education_human_development": 60,
      "rule_of_law_corruption_institutions": 42,
      "welfare_delivery_inclusion": 74,
      "federalism_democratic_norms": 44,
      "foreign_policy_strategic_autonomy": 64,
      "reforms_long_term_direction": 66,
      "weighted_total": 63.4
    },
    "P. V. Narasimha Rao": {
      "economic_growth_jobs_fiscal": 88,
      "inflation_poverty_cost_of_living": 62,
      "national_security_internal_order": 50,
      "infrastructure_productive_capacity": 52,
      "health_education_human_development": 45,
      "rule_of_law_corruption_institutions": 42,
      "welfare_delivery_inclusion": 40,
      "federalism_democratic_norms": 48,
      "foreign_policy_strategic_autonomy": 70,
      "reforms_long_term_direction": 90,
      "weighted_total": 59.48
    },
    "Jawaharlal Nehru": {
      "economic_growth_jobs_fiscal": 45,
      "inflation_poverty_cost_of_living": 40,
      "national_security_internal_order": 35,
      "infrastructure_productive_capacity": 62,
      "health_education_human_development": 55,
      "rule_of_law_corruption_institutions": 70,
      "welfare_delivery_inclusion": 48,
      "federalism_democratic_norms": 72,
      "foreign_policy_strategic_autonomy": 48,
      "reforms_long_term_direction": 40,
      "weighted_total": 50.69
    },
    "Atal Bihari Vajpayee": {
      "economic_growth_jobs_fiscal": 72,
      "inflation_poverty_cost_of_living": 68,
      "national_security_internal_order": 62,
      "infrastructure_productive_capacity": 82,
      "health_education_human_development": 58,
      "rule_of_law_corruption_institutions": 48,
      "welfare_delivery_inclusion": 55,
      "federalism_democratic_norms": 62,
      "foreign_policy_strategic_autonomy": 74,
      "reforms_long_term_direction": 70,
      "weighted_total": 65.38
    },
    "Rajiv Gandhi": {
      "economic_growth_jobs_fiscal": 58,
      "inflation_poverty_cost_of_living": 52,
      "national_security_internal_order": 38,
      "infrastructure_productive_capacity": 60,
      "health_education_human_development": 58,
      "rule_of_law_corruption_institutions": 35,
      "welfare_delivery_inclusion": 42,
      "federalism_democratic_norms": 48,
      "foreign_policy_strategic_autonomy": 42,
      "reforms_long_term_direction": 50,
      "weighted_total": 48.86
    }
  }
}
```