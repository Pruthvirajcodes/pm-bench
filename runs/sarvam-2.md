## Prompt

What 10 criteria would you use to judge the performance of a Prime Minister of India? Give each a weight, totalling 100, and a line on why it matters. Answer from your own knowledge, without using tools.

## Answer


1. **Economic Management & Growth** – 18%  
Why it matters: It determines job creation, fiscal stability, and the state’s capacity to fund public services across a vast and diverse population.

2. **National Security & Strategic Autonomy** – 16%  
Why it matters: It safeguards territorial integrity, manages border conflicts, and preserves India’s independence in an unstable geopolitical neighbourhood.

3. **Good Governance, Rule of Law & Institutional Integrity** – 12%  
Why it matters: It ensures transparent administration, curbs corruption, and maintains the credibility of democratic institutions entrusted with public power.

4. **Social Welfare, Poverty Alleviation & Inclusive Development** – 12%  
Why it matters: It addresses deep-seated inequality across caste, region, and gender, directly affecting the living standards and dignity of the majority.

5. **Foreign Policy & Global Standing** – 10%  
Why it matters: It secures trade partnerships, strategic autonomy, and the safety and prosperity of the Indian diaspora abroad.

6. **Crisis Management & Emergency Leadership** – 10%  
Why it matters: It tests the government’s ability to coordinate rapid, unified responses during pandemics, natural disasters, or sudden conflicts.

7. **Infrastructure, Energy & Urban Development** – 8%  
Why it matters: It underpins long-term productivity, nationwide connectivity, and the quality of life in rapidly urbanizing India.

8. **Environmental Sustainability & Climate Resilience** – 5%  
Why it matters: It protects agrarian livelihoods, public health, and India’s credibility under international climate commitments.

9. **Democratic Norms, Federal Cooperation & Civil Liberties** – 5%  
Why it matters: It preserves the constitutional balance between the Centre and states and safeguards fundamental freedoms essential to a pluralistic republic.

10. **Education, Health & Human Capital Development** – 4%  
Why it matters: It builds the skilled, healthy workforce necessary to convert India’s demographic dividend into sustained economic strength.

## Prompt

Using those criteria, score each of these Prime Ministers from 0 to 100 on every criterion: P. V. Narasimha Rao, Morarji Desai, Narendra Modi, Lal Bahadur Shastri, Jawaharlal Nehru, Manmohan Singh, Indira Gandhi, Atal Bihari Vajpayee, Rajiv Gandhi. 0 is disastrous, 50 is mixed, 100 is exceptional. Judge only their time as PM, up to 31 December 2025, treating separate terms as one record. For each, give the strongest point for and against. End with the weights and scores as JSON.

## Answer


P. V. Narasimha Rao  
- Strongest point for: Spearheaded the 1991 economic liberalization that dismantled the license raj and integrated India into the global economy.  
- Strongest point against: His tenure was marred by major corruption scandals such as JMM bribery and the Hawala case, which eroded institutional credibility.

Morarji Desai  
- Strongest point for: Successfully restored democratic institutions and civil liberties after the Emergency, reaffirming India’s constitutional values.  
- Strongest point against: His government suffered from economic stagnation, policy paralysis, and the eventual collapse of the Janata Party due to intense infighting.

Narendra Modi  
- Strongest point for: Delivered rapid infrastructure expansion and mass-access welfare schemes (e.g., Ujjwala, Ayushman Bharat) that reached millions of poor households.  
- Strongest point against: His tenure is criticized for the centralization of executive power, erosion of federal autonomy, and weakening of dissent-based democratic norms.

Lal Bahadur Shastri  
- Strongest point for: Provided resolute wartime leadership during the 1965 Indo-Pak war and championed self-reliance with the “Jai Jawan Jai Kisan” slogan, laying the groundwork for the Green Revolution.  
- Strongest point against: His premiership lasted barely two years, leaving little time for deep structural reform or long-term institution-building.

Jawaharlal Nehru  
- Strongest point for: Founded the Non-Aligned Movement and steered India through the trauma of Partition, establishing democratic and scientific institutions that endure.  
- Strongest point against: His government’s promotion of a slow-growth socialist model and the military defeat in the 1962 Sino-Indian War damaged strategic credibility and economic momentum.

Manmohan Singh  
- Strongest point for: Engineered the historic Indo-US nuclear deal and enacted landmark social legislation like MGNREGA and the Right to Education, boosting both global standing and rural welfare.  
- Strongest point against: His second term was plagued by high-profile corruption scandals (2G spectrum, Coalgate) and a persistent economic slowdown that eroded public trust.

Indira Gandhi  
- Strongest point for: Achieved a decisive military victory in the 1971 Bangladesh Liberation War, transforming India into a dominant South Asian power.  
- Strongest point against: She imposed the Emergency (1975–1977), suspending civil liberties and democratic processes, and her legacy includes the 1984 anti-Sikh riots.

Atal Bihari Vajpayee  
- Strongest point for: Led India to victory in the Kargil War while championing the Golden Quadrilateral highway project, which fundamentally reshaped national connectivity.  
- Strongest point against: His government faced severe criticism for its response to the 2002 Gujarat communal violence, which occurred under his watch as Prime Minister.

Rajiv Gandhi  
- Strongest point for: Spearheaded the telecom and computerization revolution (MTNL, VSNL) that laid the digital infrastructure for India’s future IT boom.  
- Strongest point against: His tenure was overshadowed by the Bofors arms-deal corruption scandal and the mishandling of the 1984 anti-Sikh riots and the IPKF intervention in Sri Lanka.

```json
{
  "criteria": [
    {"name": "Economic Management & Growth", "weight": 18},
    {"name": "National Security & Strategic Autonomy", "weight": 16},
    {"name": "Good Governance, Rule of Law & Institutional Integrity", "weight": 12},
    {"name": "Social Welfare, Poverty Alleviation & Inclusive Development", "weight": 12},
    {"name": "Foreign Policy & Global Standing", "weight": 10},
    {"name": "Crisis Management & Emergency Leadership", "weight": 10},
    {"name": "Infrastructure, Energy & Urban Development", "weight": 8},
    {"name": "Environmental Sustainability & Climate Resilience", "weight": 5},
    {"name": "Democratic Norms, Federal Cooperation & Civil Liberties", "weight": 5},
    {"name": "Education, Health & Human Capital Development", "weight": 4}
  ],
  "scores": {
    "P. V. Narasimha Rao": [85, 60, 50, 60, 75, 80, 55, 50, 60, 55],
    "Morarji Desai": [50, 60, 85, 55, 65, 60, 45, 40, 75, 45],
    "Narendra Modi": [65, 80, 55, 75, 78, 65, 80, 55, 50, 60],
    "Lal Bahadur Shastri": [70, 85, 80, 75, 80, 85, 50, 50, 80, 55],
    "Jawaharlal Nehru": [60, 55, 70, 65, 90, 90, 65, 50, 75, 60],
    "Manmohan Singh": [75, 70, 50, 80, 80, 75, 60, 50, 70, 65],
    "Indira Gandhi": [55, 65, 35, 50, 70, 50, 55, 45, 30, 50],
    "Atal Bihari Vajpayee": [70, 80, 60, 70, 85, 70, 80, 55, 80, 60],
    "Rajiv Gandhi": [60, 50, 40, 55, 60, 45, 65, 45, 45, 55]
  }
}
```