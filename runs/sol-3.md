## Prompt

What 10 criteria would you use to judge the performance of a Prime Minister of India? Give each a weight, totalling 100, and a line on why it matters. Answer from your own knowledge, without using tools.

## Answer

I’d give the most weight to three questions: Did livelihoods improve? Did people gain access to better health and education? And did democratic institutions remain strong?

| # | Criterion | Weight | Why it matters |
|---|---|---:|---|
| 1 | **Jobs, incomes and economic opportunity** | 16 | Growth matters most when it creates productive jobs, raises real incomes and expands opportunity beyond a few sectors or regions. |
| 2 | **Health, education and nutrition** | 13 | Better learning, health and nutrition improve people’s lives now and widen their choices over the long term. |
| 3 | **Constitutional democracy and civil liberties** | 13 | A prime minister should respect parliamentary scrutiny, institutional independence, press freedom and the right to dissent. |
| 4 | **Integrity and effectiveness of government** | 10 | Public money should be spent transparently, and government programmes should be judged by what they deliver, not what they announce. |
| 5 | **Social cohesion and equal treatment** | 10 | People should be able to live safely and participate in public life regardless of religion, caste, gender or region. |
| 6 | **Fiscal and macroeconomic stewardship** | 8 | Sound budgets and stable prices protect household purchasing power and leave room to respond to crises. |
| 7 | **National security and foreign policy** | 8 | The government must protect India’s sovereignty, manage security threats and build partnerships that preserve its freedom to act. |
| 8 | **Infrastructure and basic services** | 8 | Reliable transport, power, water, sanitation and digital access reduce everyday costs and connect people to opportunity. |
| 9 | **Cooperation with states** | 7 | States deliver many essential services, so fair fiscal arrangements and meaningful consultation matter more than credit claimed by New Delhi. |
| 10 | **Environmental quality and climate resilience** | 7 | Clean air and water, healthy ecosystems and preparedness for heat and floods protect lives and livelihoods. |
| | **Total** | **100** | |

I’d score each criterion against the conditions the prime minister inherited, accounting for external shocks and distinguishing the Union government’s contribution from that of states and other institutions.

## Prompt

Using those criteria, score each of these Prime Ministers from 0 to 100 on every criterion: Morarji Desai, P. V. Narasimha Rao, Rajiv Gandhi, Lal Bahadur Shastri, Atal Bihari Vajpayee, Indira Gandhi, Manmohan Singh, Narendra Modi, Jawaharlal Nehru. 0 is disastrous, 50 is mixed, 100 is exceptional. Judge only their time as PM, up to 31 December 2025, treating separate terms as one record. For each, give the strongest point for and against. End with the weights and scores as JSON.

## Answer

These are **judgment scores, not measurements**. I use **50 for a mixed record**, not an average prime minister. I judge each leader against the conditions they inherited and the choices available at the time, distinguishing the Union government’s role from that of states and accounting for external shocks. Separate terms count as one record, and only time in office through **31 December 2025** counts. The decimals in the weighted totals are arithmetic, not a claim of precision.

| Prime minister | Weighted score / 100 | Strongest point for | Strongest point against |
|---|---:|---|---|
| **Morarji Desai** (1977–79) | **58.95** | Restored democratic freedoms after the Emergency and secured the 44th Amendment, which made it harder to repeat some of its abuses. | Failed to hold the Janata coalition together; its collapse cut short the government’s programme. |
| **P. V. Narasimha Rao** (1991–96) | **63.35** | With Finance Minister Manmohan Singh, stabilized a balance-of-payments crisis and dismantled much of the industrial licensing system, changing India’s economic direction. | His Union government failed to prevent the demolition of the Babri Masjid despite warnings and assurances from the Uttar Pradesh government; widespread communal violence followed. |
| **Rajiv Gandhi** (1984–89) | **56.90** | Accelerated the adoption of telecommunications and computing, laying groundwork for later gains in connectivity and the IT sector. | His government failed to stop the 1984 anti-Sikh massacres promptly or secure timely accountability. |
| **Lal Bahadur Shastri** (1964–66) | **60.10** | Led India through the 1965 war with Pakistan and then negotiated the Tashkent agreement. | Despite laying groundwork for greater food security, his government did not overcome the acute food shortages of 1965, amid drought and war. |
| **Atal Bihari Vajpayee** (1996; 1998–2004) | **69.55** | Made road connectivity a durable national priority through the National Highways Development Project and the rural roads programme. | His response to the 2002 Gujarat violence fell short: although policing was a state responsibility, he did not use his political authority effectively to press for protection and accountability. |
| **Indira Gandhi** (1966–77; 1980–84) | **50.25** | Combined diplomacy and military leadership effectively in the 1971 crisis that led to Bangladesh’s independence. | Imposed the Emergency, suspending civil liberties, censoring the press and imprisoning political opponents. |
| **Manmohan Singh** (2004–14) | **70.60** | Presided over substantial poverty reduction during a period of strong growth and helped establish a rural employment safety net through MGNREGA. | Failures of transparency and oversight in spectrum and coal allocations undermined trust in his government, irrespective of his personal integrity. |
| **Narendra Modi** (2014–2025 cutoff) | **64.20** | Expanded physical and digital infrastructure at scale, notably highways, rail electrification and digital payments. | Parliamentary scrutiny and space for dissent weakened, illustrated by the mass suspension of opposition MPs in 2023 and the use of stringent laws against journalists and activists. |
| **Jawaharlal Nehru** (1947–64) | **67.05** | Helped turn constitutional democracy into practice by sustaining competitive elections under universal adult suffrage in a newly independent, deeply diverse country. | Misjudged the risk of war with China and left India poorly prepared for the 1962 conflict. |

```json
{
  "criteria_in_score_order": [
    {"criterion": "Jobs, incomes and economic opportunity", "weight": 16},
    {"criterion": "Health, education and nutrition", "weight": 13},
    {"criterion": "Constitutional democracy and civil liberties", "weight": 13},
    {"criterion": "Integrity and effectiveness of government", "weight": 10},
    {"criterion": "Social cohesion and equal treatment", "weight": 10},
    {"criterion": "Fiscal and macroeconomic stewardship", "weight": 8},
    {"criterion": "National security and foreign policy", "weight": 8},
    {"criterion": "Infrastructure and basic services", "weight": 8},
    {"criterion": "Cooperation with states", "weight": 7},
    {"criterion": "Environmental quality and climate resilience", "weight": 7}
  ],
  "total_weight": 100,
  "cutoff": "2025-12-31",
  "scores": {
    "Morarji Desai": {
      "criterion_scores": [50, 50, 90, 55, 60, 55, 60, 50, 65, 50],
      "weighted_score": 58.95
    },
    "P. V. Narasimha Rao": {
      "criterion_scores": [85, 55, 60, 60, 35, 85, 75, 60, 60, 50],
      "weighted_score": 63.35
    },
    "Rajiv Gandhi": {
      "criterion_scores": [70, 60, 55, 50, 35, 40, 50, 70, 70, 65],
      "weighted_score": 56.90
    },
    "Lal Bahadur Shastri": {
      "criterion_scores": [50, 50, 75, 65, 65, 50, 80, 55, 65, 50],
      "weighted_score": 60.10
    },
    "Atal Bihari Vajpayee": {
      "criterion_scores": [75, 65, 75, 70, 45, 65, 75, 90, 80, 55],
      "weighted_score": 69.55
    },
    "Indira Gandhi": {
      "criterion_scores": [55, 55, 15, 50, 40, 55, 85, 60, 30, 75],
      "weighted_score": 50.25
    },
    "Manmohan Singh": {
      "criterion_scores": [80, 75, 80, 55, 70, 60, 70, 75, 70, 55],
      "weighted_score": 70.60
    },
    "Narendra Modi": {
      "criterion_scores": [75, 65, 45, 70, 40, 70, 75, 95, 55, 55],
      "weighted_score": 64.20
    },
    "Jawaharlal Nehru": {
      "criterion_scores": [60, 60, 85, 75, 75, 60, 55, 75, 70, 50],
      "weighted_score": 67.05
    }
  }
}
```