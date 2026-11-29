## Prompt

What 10 criteria would you use to judge the performance of a Prime Minister of India? Give each a weight, totalling 100, and a line on why it matters. Answer from your own knowledge, without using tools.

## Answer

1. **Economic management and job creation – 15**  
   Sustainable growth, inflation control, fiscal discipline, and employment determine whether prosperity reaches ordinary households.

2. **National security and internal stability – 15**  
   Protecting borders, countering terrorism, and maintaining law and order are the most basic duties of any Indian PM.

3. **Foreign policy and strategic autonomy – 10**  
   Managing relations with neighbours and major powers directly affects India’s security, trade, energy, and global standing.

4. **Social welfare and poverty reduction – 10**  
   Effective delivery of food, health, education, housing, and rural employment schemes reduces deprivation and builds human capital.

5. **Infrastructure and development delivery – 10**  
   Roads, railways, power, digital public infrastructure, and urban-rural connectivity are the physical foundation of growth and ease of living.

6. **Federal relations and constitutional conduct – 10**  
   Respecting states, cooperative federalism, and safeguarding democratic institutions keep India’s diverse union functional and stable.

7. **Legislative effectiveness and governance reform – 8**  
   The ability to pass needed laws, simplify administration, and curb corruption improves the daily experience of citizens.

8. **Crisis management and disaster response – 7**  
   Pandemics, natural disasters, and economic shocks test a PM’s speed, competence, and compassion under pressure.

9. **Integrity and institutional accountability – 8**  
   Personal probity and allowing bodies like the CAG, judiciary, and election authorities to function independently protect democracy.

10. **Inclusive leadership and communication – 7**  
    A PM must unite a vast, diverse society, articulate a credible national vision, and represent all regions, castes, religions, and genders.

## Prompt

Using those criteria, score each of these Prime Ministers from 0 to 100 on every criterion: Morarji Desai, P. V. Narasimha Rao, Rajiv Gandhi, Lal Bahadur Shastri, Atal Bihari Vajpayee, Indira Gandhi, Manmohan Singh, Narendra Modi, Jawaharlal Nehru. 0 is disastrous, 50 is mixed, 100 is exceptional. Judge only their time as PM, up to 31 December 2025, treating separate terms as one record. For each, give the strongest point for and against. End with the weights and scores as JSON.

## Answer

**Note:** These are subjective, reasoned grades on a 0–100 scale; 50 is a mixed record.

### Jawaharlal Nehru
- **Strongest for:** Built India’s democratic foundations, planning institutions, scientific-industrial base, and non-aligned global stature.
- **Strongest against:** The 1962 China war defeat and slow, state-heavy economic growth.

### Lal Bahadur Shastri
- **Strongest for:** Calm, honest leadership during the 1965 war and food crisis; “Jai Jawan Jai Kisan” unified the country.
- **Strongest against:** Tenure too short; economic transformation and Green Revolution were only beginning.

### Indira Gandhi
- **Strongest for:** Decisive 1971 Bangladesh war, Green Revolution, bank nationalisation, and India’s 1974 nuclear test.
- **Strongest against:** The 1975–77 Emergency suspended democracy, and centralisation plus Operation Blue Star gravely destabilised the nation.

### Morarji Desai
- **Strongest for:** Restored civil liberties and democratic norms after the Emergency; personally incorruptible.
- **Strongest against:** Weak coalition management, economic drift, high inflation, and no transformative agenda.

### Rajiv Gandhi
- **Strongest for:** Modernisation push in computers and telecom, Punjab/Assam accords, and Panchayati Raj initiatives.
- **Strongest against:** Bofors scandal, the Sri Lanka IPKF disaster, and mishandling of the 1984 anti-Sikh riots and Shah Bano reversal.

### P. V. Narasimha Rao
- **Strongest for:** The 1991 economic liberalisation rescued India from crisis and set it on a higher-growth path.
- **Strongest against:** Failure to prevent the Babri Masjid demolition and serious corruption allegations.

### Atal Bihari Vajpayee
- **Strongest for:** Pokhran-II, successful Kargil response, highways/telecom expansion, and stable coalition leadership.
- **Strongest against:** The 2002 Gujarat riots and coalition constraints limited administrative decisiveness.

### Manmohan Singh
- **Strongest for:** A high-growth decade, NREGA and RTI, the Indo-US nuclear deal, and steady handling of the 2008 global crisis.
- **Strongest against:** 2G/Coal-era corruption and policy paralysis in his second term, with a perception of weak leadership.

### Narendra Modi
- **Strongest for:** Major infrastructure and digital-public-infrastructure expansion, welfare delivery at scale, and assertive foreign policy.
- **Strongest against:** Weak job creation, communal polarisation, federal-institutional strains, and the COVID migrant crisis mishandling.

```json
{
  "weights": {
    "economic_management_jobs": 15,
    "national_security_internal_stability": 15,
    "foreign_policy": 10,
    "social_welfare_poverty_reduction": 10,
    "infrastructure_development": 10,
    "federal_relations_constitutional_conduct": 10,
    "legislative_effectiveness": 8,
    "crisis_management": 7,
    "integrity_accountability": 8,
    "inclusive_leadership_communication": 7
  },
  "scores": {
    "Jawaharlal Nehru": {
      "economic_management_jobs": 55,
      "national_security_internal_stability": 45,
      "foreign_policy": 68,
      "social_welfare_poverty_reduction": 62,
      "infrastructure_development": 70,
      "federal_relations_constitutional_conduct": 72,
      "legislative_effectiveness": 75,
      "crisis_management": 60,
      "integrity_accountability": 88,
      "inclusive_leadership_communication": 78
    },
    "Lal Bahadur Shastri": {
      "economic_management_jobs": 62,
      "national_security_internal_stability": 78,
      "foreign_policy": 68,
      "social_welfare_poverty_reduction": 65,
      "infrastructure_development": 52,
      "federal_relations_constitutional_conduct": 72,
      "legislative_effectiveness": 52,
      "crisis_management": 72,
      "integrity_accountability": 92,
      "inclusive_leadership_communication": 80
    },
    "Indira Gandhi": {
      "economic_management_jobs": 58,
      "national_security_internal_stability": 60,
      "foreign_policy": 78,
      "social_welfare_poverty_reduction": 62,
      "infrastructure_development": 55,
      "federal_relations_constitutional_conduct": 30,
      "legislative_effectiveness": 38,
      "crisis_management": 55,
      "integrity_accountability": 30,
      "inclusive_leadership_communication": 58
    },
    "Morarji Desai": {
      "economic_management_jobs": 35,
      "national_security_internal_stability": 50,
      "foreign_policy": 52,
      "social_welfare_poverty_reduction": 48,
      "infrastructure_development": 38,
      "federal_relations_constitutional_conduct": 60,
      "legislative_effectiveness": 45,
      "crisis_management": 40,
      "integrity_accountability": 72,
      "inclusive_leadership_communication": 48
    },
    "Rajiv Gandhi": {
      "economic_management_jobs": 58,
      "national_security_internal_stability": 45,
      "foreign_policy": 55,
      "social_welfare_poverty_reduction": 52,
      "infrastructure_development": 62,
      "federal_relations_constitutional_conduct": 45,
      "legislative_effectiveness": 50,
      "crisis_management": 35,
      "integrity_accountability": 35,
      "inclusive_leadership_communication": 55
    },
    "P. V. Narasimha Rao": {
      "economic_management_jobs": 82,
      "national_security_internal_stability": 45,
      "foreign_policy": 72,
      "social_welfare_poverty_reduction": 55,
      "infrastructure_development": 65,
      "federal_relations_constitutional_conduct": 35,
      "legislative_effectiveness": 68,
      "crisis_management": 88,
      "integrity_accountability": 38,
      "inclusive_leadership_communication": 50
    },
    "Atal Bihari Vajpayee": {
      "economic_management_jobs": 72,
      "national_security_internal_stability": 62,
      "foreign_policy": 76,
      "social_welfare_poverty_reduction": 62,
      "infrastructure_development": 76,
      "federal_relations_constitutional_conduct": 60,
      "legislative_effectiveness": 58,
      "crisis_management": 55,
      "integrity_accountability": 68,
      "inclusive_leadership_communication": 58
    },
    "Manmohan Singh": {
      "economic_management_jobs": 72,
      "national_security_internal_stability": 55,
      "foreign_policy": 72,
      "social_welfare_poverty_reduction": 80,
      "infrastructure_development": 62,
      "federal_relations_constitutional_conduct": 55,
      "legislative_effectiveness": 52,
      "crisis_management": 62,
      "integrity_accountability": 48,
      "inclusive_leadership_communication": 50
    },
    "Narendra Modi": {
      "economic_management_jobs": 66,
      "national_security_internal_stability": 60,
      "foreign_policy": 72,
      "social_welfare_poverty_reduction": 72,
      "infrastructure_development": 82,
      "federal_relations_constitutional_conduct": 38,
      "legislative_effectiveness": 55,
      "crisis_management": 45,
      "integrity_accountability": 42,
      "inclusive_leadership_communication": 50
    }
  },
  "weighted_totals_out_of_100": {
    "Jawaharlal Nehru": 64.9,
    "Lal Bahadur Shastri": 68.9,
    "Indira Gandhi": 53.6,
    "Morarji Desai": 48.1,
    "Rajiv Gandhi": 50.0,
    "P. V. Narasimha Rao": 59.9,
    "Atal Bihari Vajpayee": 65.5,
    "Manmohan Singh": 61.8,
    "Narendra Modi": 59.7
  }
}
```