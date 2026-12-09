import type { ObjectiveSection } from "./objectives";

export const pediatricsCatalog: { name: string; short: string; sections: ObjectiveSection[] } = {
  "name": "Pediatrics",
  "short": "PEDS",
  "sections": [
    {
      "num": "01",
      "title": "Clinical skills",
      "blurb": "Pediatric history taking, age-appropriate examination, growth assessment, communication, documentation and professionalism.",
      "groups": [
        {
          "title": "History and physical examination",
          "items": [
            {
              "id": "rteh47",
              "legacyId": "s1-g1-i1",
              "priority": true,
              "text": "Obtain a pediatric history that includes birth history, feeding history, immunizations, developmental milestones, past medical history, family history, social history, and review of systems, adapting the source and depth of information to the child's age"
            },
            {
              "id": "1aolkf4",
              "legacyId": "s1-g1-i2",
              "priority": false,
              "text": "Conduct a triadic interview, directing questions to the child, the caregiver, and both together as developmentally appropriate, and identify when caregiver and child accounts conflict"
            },
            {
              "id": "16swed3",
              "legacyId": "s1-g1-i3",
              "priority": true,
              "text": "Perform an age-appropriate physical examination on a newborn, infant, child, and adolescent, modifying technique, sequence, and approach to the child's developmental stage and level of cooperation"
            },
            {
              "id": "yy8uo0",
              "legacyId": "s1-g1-i4",
              "priority": false,
              "text": "Assess vital signs against age-specific reference ranges and recognize tachycardia, tachypnea, hypotension, and fever thresholds that differ by age"
            },
            {
              "id": "jfj2ky",
              "legacyId": "s1-g1-i5",
              "priority": false,
              "text": "Perform a newborn examination including fontanelles, red reflex, palate, cardiac murmurs and femoral pulses, hip stability by Ortolani and Barlow maneuvers, and genital and anogenital examination"
            },
            {
              "id": "15z5e3g",
              "legacyId": "s1-g1-i6",
              "priority": false,
              "text": "Examine the ears, nose, and throat in a young child, including pneumatic otoscopy, and distinguish acute otitis media from otitis media with effusion and from a normal examination"
            },
            {
              "id": "1q9dfyc",
              "legacyId": "s1-g1-i7",
              "priority": false,
              "text": "Assess hydration status in a child using mucous membranes, skin turgor, capillary refill, fontanelle, urine output, and weight change, and grade dehydration as mild, moderate, or severe"
            },
            {
              "id": "1qnru9r",
              "legacyId": "s1-g1-i8",
              "priority": false,
              "text": "Recognize the acutely ill child on examination, including lethargy, poor perfusion, increased work of breathing, and altered responsiveness, and state the immediate stabilization steps"
            }
          ]
        },
        {
          "title": "Growth and development assessment",
          "items": [
            {
              "id": "1561op4",
              "legacyId": "s1-g2-i1",
              "priority": true,
              "text": "Plot length or height, weight, head circumference, and body mass index on the correct growth chart (WHO standards under age 2, CDC references at age 2 and older) and interpret percentile, z-score, and crossing of percentile lines"
            },
            {
              "id": "1hup2ps",
              "legacyId": "s1-g2-i2",
              "priority": false,
              "text": "Distinguish constitutional growth patterns, including familial short stature and constitutional delay of growth and puberty, from pathologic short stature requiring evaluation"
            },
            {
              "id": "9ywl92",
              "legacyId": "s1-g2-i3",
              "priority": true,
              "text": "State the expected developmental milestones by age across gross motor, fine motor, language, and social domains, from newborn reflexes through school readiness"
            },
            {
              "id": "1pcmnwr",
              "legacyId": "s1-g2-i4",
              "priority": false,
              "text": "Administer and interpret a standardized developmental screening instrument and distinguish developmental surveillance from developmental screening"
            },
            {
              "id": "7kz66r",
              "legacyId": "s1-g2-i5",
              "priority": false,
              "text": "Identify red flags for developmental delay, including loss of previously acquired skills at any age, no babbling by 12 months, no single words by 16 months, and no two-word phrases by 24 months"
            },
            {
              "id": "22zspw",
              "legacyId": "s1-g2-i6",
              "priority": false,
              "text": "Assess pubertal development using Tanner staging and state the age ranges for normal puberty, precocious puberty (before age 8 in girls, before age 9 in boys), and delayed puberty"
            }
          ]
        },
        {
          "title": "Communication and documentation",
          "items": [
            {
              "id": "jsw0ca",
              "legacyId": "s1-g3-i1",
              "priority": true,
              "text": "Present a pediatric patient concisely, including age in days, months, or years as appropriate, growth parameters with percentiles, immunization status, and developmental stage relevant to the presentation"
            },
            {
              "id": "1be9yhw",
              "legacyId": "s1-g3-i2",
              "priority": false,
              "text": "Write an admission note, daily progress note, and outpatient visit note for a pediatric patient, including weight-based dosing calculations for every medication ordered"
            },
            {
              "id": "3fycvz",
              "legacyId": "s1-g3-i3",
              "priority": false,
              "text": "Explain a diagnosis and treatment plan to a child at a developmentally appropriate level and to the caregiver, and confirm comprehension using teach-back"
            },
            {
              "id": "18zeql0",
              "legacyId": "s1-g3-i4",
              "priority": false,
              "text": "Conduct an adolescent interview using the HEADSS framework (home, education, activities, drugs, sexuality, suicide and mood) and state the limits of adolescent confidentiality"
            },
            {
              "id": "6z1b21",
              "legacyId": "s1-g3-i5",
              "priority": false,
              "text": "Give and receive a structured handoff for a pediatric patient, including weight, allergies, code status discussion with the family, and anticipated contingencies"
            },
            {
              "id": "13gyxsh",
              "legacyId": "s1-g3-i6",
              "priority": false,
              "text": "Counsel a caregiver on vaccine hesitancy using evidence-based communication, addressing specific concerns without dismissing them"
            }
          ]
        },
        {
          "title": "Professionalism, ethics and systems",
          "items": [
            {
              "id": "ndntwg",
              "legacyId": "s1-g4-i1",
              "priority": false,
              "text": "Distinguish parental permission from child assent and state when assent should be sought and when it may be overridden"
            },
            {
              "id": "z0pimm",
              "legacyId": "s1-g4-i2",
              "priority": false,
              "text": "State the circumstances in which a minor may consent to care without parental permission, including emergency care and, as state law allows, care for sexually transmitted infections, contraception, and substance use"
            },
            {
              "id": "gnqcbw",
              "legacyId": "s1-g4-i3",
              "priority": true,
              "text": "Recognize physical abuse, sexual abuse, and neglect, including sentinel injuries in infants, the TEN-4-FACESp bruising pattern, and abusive head trauma, and state the mandatory reporting obligation and process"
            },
            {
              "id": "eob7kh",
              "legacyId": "s1-g4-i4",
              "priority": false,
              "text": "Identify the surrogate decision-making framework for children and describe how disagreements between caregivers and the care team are addressed"
            },
            {
              "id": "i4hidf",
              "legacyId": "s1-g4-i5",
              "priority": false,
              "text": "Describe the role of the medical home, care coordination, and community resources for children with medical complexity"
            },
            {
              "id": "jjfjnv",
              "legacyId": "s1-g4-i6",
              "priority": false,
              "text": "Identify disparities in child health outcomes by race, ethnicity, socioeconomic status, and geography, and state how social determinants of health change the clinical plan"
            }
          ]
        }
      ]
    },
    {
      "num": "02",
      "title": "Newborn and neonatal care",
      "blurb": "The newborn examination, nursery care, neonatal jaundice, feeding, and common problems of prematurity.",
      "groups": [
        {
          "title": "Newborn examination and nursery care",
          "items": [
            {
              "id": "1vgsx32",
              "legacyId": "s2-g1-i1",
              "priority": true,
              "text": "Perform a complete newborn examination and distinguish normal findings, including caput succedaneum, cephalohematoma, Mongolian spots, erythema toxicum, and milia, from findings requiring evaluation"
            },
            {
              "id": "16r9uqv",
              "legacyId": "s2-g1-i2",
              "priority": false,
              "text": "Assign Apgar scores at 1 and 5 minutes and state what each component measures and what a low score does and does not predict"
            },
            {
              "id": "14p3enw",
              "legacyId": "s2-g1-i3",
              "priority": false,
              "text": "State the routine newborn interventions and their indications: vitamin K prophylaxis, erythromycin eye prophylaxis, hepatitis B vaccination within 24 hours, and critical congenital heart disease screening by pulse oximetry"
            },
            {
              "id": "q65qv5",
              "legacyId": "s2-g1-i4",
              "priority": false,
              "text": "Describe newborn screening, including the conditions screened, the timing of specimen collection, and the follow-up required for an abnormal result"
            },
            {
              "id": "1a3mvk8",
              "legacyId": "s2-g1-i5",
              "priority": false,
              "text": "Evaluate a newborn with respiratory distress, distinguishing transient tachypnea of the newborn, respiratory distress syndrome, meconium aspiration, and pneumonia by history, examination, and radiographic pattern"
            },
            {
              "id": "dmcxh0",
              "legacyId": "s2-g1-i6",
              "priority": false,
              "text": "Manage neonatal hypoglycemia, including risk factors, monitoring thresholds, and treatment with feeding, intravenous dextrose, and glucagon when indicated"
            }
          ]
        },
        {
          "title": "Neonatal jaundice and feeding",
          "items": [
            {
              "id": "pbagrx",
              "legacyId": "s2-g2-i1",
              "priority": true,
              "text": "Evaluate neonatal jaundice by age in hours, distinguishing physiologic jaundice from pathologic jaundice (onset within 24 hours, rate of rise, direct bilirubin fraction, or persistence beyond 2 weeks)"
            },
            {
              "id": "1e3b1mi",
              "legacyId": "s2-g2-i2",
              "priority": false,
              "text": "Apply the American Academy of Pediatrics hyperbilirubinemia guideline to decide between observation, phototherapy, and exchange transfusion, incorporating gestational age and neurotoxicity risk factors"
            },
            {
              "id": "1en5xk7",
              "legacyId": "s2-g2-i3",
              "priority": false,
              "text": "Distinguish ABO and Rh hemolytic disease of the newborn, state the role of maternal anti-D immunoglobulin, and interpret the direct antiglobulin test"
            },
            {
              "id": "188ole8",
              "legacyId": "s2-g2-i4",
              "priority": false,
              "text": "Distinguish breastfeeding jaundice from breast milk jaundice by timing, feeding history, and weight trajectory"
            },
            {
              "id": "paqeox",
              "legacyId": "s2-g2-i5",
              "priority": true,
              "text": "Counsel on breastfeeding, including latch, feeding frequency, signs of adequate intake, and expected stool and void patterns, and recognize poor weight gain requiring intervention"
            },
            {
              "id": "13ve06v",
              "legacyId": "s2-g2-i6",
              "priority": false,
              "text": "Compare breast milk, standard formula, and specialized formulas, and state when each is indicated and when cow's milk should not be introduced"
            }
          ]
        },
        {
          "title": "Prematurity and neonatal intensive care",
          "items": [
            {
              "id": "jgw2oo",
              "legacyId": "s2-g3-i1",
              "priority": false,
              "text": "Classify infants as preterm, late preterm, term, and post-term, and as small, appropriate, or large for gestational age, and state the risks associated with each classification"
            },
            {
              "id": "1xs434d",
              "legacyId": "s2-g3-i2",
              "priority": false,
              "text": "Describe the complications of prematurity: respiratory distress syndrome and surfactant deficiency, bronchopulmonary dysplasia, necrotizing enterocolitis, intraventricular hemorrhage, retinopathy of prematurity, and patent ductus arteriosus"
            },
            {
              "id": "8xnwka",
              "legacyId": "s2-g3-i3",
              "priority": false,
              "text": "State the indications for antenatal corticosteroids and surfactant replacement therapy"
            },
            {
              "id": "q8xt86",
              "legacyId": "s2-g3-i4",
              "priority": false,
              "text": "Evaluate neonatal sepsis, distinguishing early-onset from late-onset disease, and state the empiric antibiotic regimen and the role of maternal risk factors including group B streptococcal status"
            },
            {
              "id": "12rzw7c",
              "legacyId": "s2-g3-i5",
              "priority": false,
              "text": "Recognize necrotizing enterocolitis by presentation and radiographic findings, including pneumatosis intestinalis and portal venous gas, and state the initial management"
            },
            {
              "id": "1efnbr4",
              "legacyId": "s2-g3-i6",
              "priority": false,
              "text": "Describe discharge criteria for a preterm infant, including feeding competence, thermoregulation, apnea monitoring, immunization timing, and follow-up for retinopathy screening and developmental surveillance"
            }
          ]
        }
      ]
    },
    {
      "num": "03",
      "title": "Growth, development, nutrition and preventive care",
      "blurb": "Normal growth and development, feeding and nutrition, immunizations, screening, and anticipatory guidance from birth through adolescence.",
      "groups": [
        {
          "title": "Growth and failure to thrive",
          "items": [
            {
              "id": "iqhe7v",
              "legacyId": "s3-g1-i1",
              "priority": true,
              "text": "Evaluate poor growth, distinguishing inadequate intake, malabsorption, increased metabolic demand, and inadequate utilization, and state the criteria for failure to thrive"
            },
            {
              "id": "19v7qg5",
              "legacyId": "s3-g1-i2",
              "priority": false,
              "text": "Generate a differential diagnosis for poor weight gain in infancy, including feeding technique, gastroesophageal reflux, cow's milk protein allergy, celiac disease, cystic fibrosis, and congenital heart disease"
            },
            {
              "id": "6pllyi",
              "legacyId": "s3-g1-i3",
              "priority": false,
              "text": "Evaluate a child with short stature, distinguishing familial short stature, constitutional delay, growth hormone deficiency, hypothyroidism, Turner syndrome, and chronic disease"
            },
            {
              "id": "1d7hb34",
              "legacyId": "s3-g1-i4",
              "priority": false,
              "text": "Evaluate obesity in a child using body mass index percentile, and state the comorbidity screening and staged management approach"
            },
            {
              "id": "stspig",
              "legacyId": "s3-g1-i5",
              "priority": false,
              "text": "Distinguish macrocephaly from hydrocephalus and microcephaly from craniosynostosis by examination and imaging indications"
            }
          ]
        },
        {
          "title": "Development and behavior",
          "items": [
            {
              "id": "jvyql",
              "legacyId": "s3-g2-i1",
              "priority": true,
              "text": "Evaluate global developmental delay and intellectual disability, distinguishing static from progressive causes, and state the first-line genetic and metabolic evaluation"
            },
            {
              "id": "17fidtd",
              "legacyId": "s3-g2-i2",
              "priority": false,
              "text": "Screen for autism spectrum disorder using a validated instrument at 18 and 24 months and describe the diagnostic features and early intervention referral"
            },
            {
              "id": "yoiw3l",
              "legacyId": "s3-g2-i3",
              "priority": false,
              "text": "Evaluate language delay, distinguishing hearing loss, autism spectrum disorder, intellectual disability, and environmental deprivation, and state the role of audiologic testing"
            },
            {
              "id": "kzbfbi",
              "legacyId": "s3-g2-i4",
              "priority": false,
              "text": "Evaluate a child with temper tantrums, sleep problems, and toilet-training difficulties, distinguishing age-appropriate behavior from behavior requiring intervention"
            },
            {
              "id": "1g8hn5q",
              "legacyId": "s3-g2-i5",
              "priority": false,
              "text": "Describe normal sleep patterns by age and counsel on safe sleep practices for infants"
            }
          ]
        },
        {
          "title": "Nutrition",
          "items": [
            {
              "id": "1585ght",
              "legacyId": "s3-g3-i1",
              "priority": true,
              "text": "State feeding recommendations by age: exclusive breastfeeding for approximately 6 months, introduction of complementary foods at about 6 months, and avoidance of cow's milk as a primary drink before 12 months"
            },
            {
              "id": "1qsqpzz",
              "legacyId": "s3-g3-i2",
              "priority": false,
              "text": "State vitamin D supplementation recommendations for breastfed infants and iron supplementation timing for preterm and term infants"
            },
            {
              "id": "1yrine7",
              "legacyId": "s3-g3-i3",
              "priority": false,
              "text": "Evaluate iron deficiency in a child, distinguishing dietary insufficiency from blood loss, and state the treatment and follow-up"
            },
            {
              "id": "15g0sbg",
              "legacyId": "s3-g3-i4",
              "priority": false,
              "text": "Counsel on prevention of dental caries, including fluoride supplementation by water fluoridation status, avoidance of juice before 12 months, and limits on juice thereafter"
            },
            {
              "id": "1w4m4ik",
              "legacyId": "s3-g3-i5",
              "priority": false,
              "text": "Recognize vitamin deficiencies and excesses relevant to childhood, including vitamin D deficiency with rickets and vitamin A toxicity"
            }
          ]
        },
        {
          "title": "Immunizations, screening and anticipatory guidance",
          "items": [
            {
              "id": "v9r1hz",
              "legacyId": "s3-g4-i1",
              "priority": true,
              "text": "State the CDC recommended immunization schedule by age, including hepatitis B, DTaP, Hib, pneumococcal conjugate, inactivated poliovirus, rotavirus, MMR, varicella, influenza, HPV, Tdap, and meningococcal vaccines, with their timing and catch-up principles"
            },
            {
              "id": "1scgttu",
              "legacyId": "s3-g4-i2",
              "priority": false,
              "text": "State the contraindications and precautions for live vaccines, including immunocompromise and recent immunoglobulin administration, and distinguish true contraindications from common misconceptions"
            },
            {
              "id": "iu260q",
              "legacyId": "s3-g4-i3",
              "priority": false,
              "text": "State the age-appropriate screening recommendations: newborn screening, hearing and vision screening, lead screening at 12 and 24 months, anemia screening, developmental and autism screening, adolescent depression screening, and dyslipidemia screening"
            },
            {
              "id": "z8i4do",
              "legacyId": "s3-g4-i4",
              "priority": true,
              "text": "Provide anticipatory guidance by age covering injury prevention (car seats, safe sleep, drowning, firearms, poisoning), nutrition, sleep, screen time, and school readiness"
            },
            {
              "id": "vaz3ij",
              "legacyId": "s3-g4-i5",
              "priority": false,
              "text": "Counsel on car seat selection and positioning by age and weight, including rear-facing until at least age 2 and booster seat use until the seat belt fits correctly"
            },
            {
              "id": "luti8z",
              "legacyId": "s3-g4-i6",
              "priority": false,
              "text": "State the components of a health supervision visit at each age and how the visit changes from infancy through adolescence"
            }
          ]
        }
      ]
    },
    {
      "num": "04",
      "title": "Acute illness: fever, respiratory, ENT and infectious disease",
      "blurb": "Fever evaluation, upper and lower respiratory illness, ear, nose and throat infection, and common pediatric infections.",
      "groups": [
        {
          "title": "Fever and sepsis",
          "items": [
            {
              "id": "vs38o4",
              "legacyId": "s4-g1-i1",
              "priority": true,
              "text": "Evaluate a febrile neonate younger than 28 days with a full sepsis evaluation, including blood, urine, and cerebrospinal fluid cultures, and state the empiric antibiotic regimen"
            },
            {
              "id": "18no17z",
              "legacyId": "s4-g1-i2",
              "priority": false,
              "text": "Apply a validated risk-stratification approach to the febrile infant aged 29 to 90 days and distinguish infants who require lumbar puncture and admission from those who may be managed as outpatients"
            },
            {
              "id": "17v5xnr",
              "legacyId": "s4-g1-i3",
              "priority": false,
              "text": "Evaluate fever without a source in an older child, including the indications for urinalysis, blood culture, and chest radiography"
            },
            {
              "id": "13vofrf",
              "legacyId": "s4-g1-i4",
              "priority": false,
              "text": "Distinguish simple from complex febrile seizures and state the evaluation, counseling, and recurrence risk for each"
            },
            {
              "id": "1vvr66v",
              "legacyId": "s4-g1-i5",
              "priority": true,
              "text": "Recognize sepsis and septic shock in a child, including age-specific vital sign abnormalities, and state the initial resuscitation sequence: recognition, vascular access, fluid boluses, antibiotics, and vasoactive support"
            },
            {
              "id": "169e1oq",
              "legacyId": "s4-g1-i6",
              "priority": false,
              "text": "Evaluate and manage meningitis in a child, including the indications for imaging before lumbar puncture, cerebrospinal fluid profiles for bacterial and viral causes, empiric therapy by age, and the timing of dexamethasone"
            }
          ]
        },
        {
          "title": "Upper respiratory and ENT",
          "items": [
            {
              "id": "1d1i8as",
              "legacyId": "s4-g2-i1",
              "priority": true,
              "text": "Distinguish viral upper respiratory infection, acute otitis media, bacterial sinusitis, streptococcal pharyngitis, and viral pharyngitis by history, examination, and testing indications"
            },
            {
              "id": "1avb1vn",
              "legacyId": "s4-g2-i2",
              "priority": false,
              "text": "State the indications for testing for group A streptococcal pharyngitis, the treatment of choice, and the suppurative and nonsuppurative complications of untreated infection, including acute rheumatic fever and post-streptococcal glomerulonephritis"
            },
            {
              "id": "xdg8bf",
              "legacyId": "s4-g2-i3",
              "priority": false,
              "text": "Evaluate recurrent otitis media and state the indications for tympanostomy tubes and for referral"
            },
            {
              "id": "i8e5ly",
              "legacyId": "s4-g2-i4",
              "priority": false,
              "text": "Distinguish croup, epiglottitis, bacterial tracheitis, and foreign body aspiration by onset, voice and cough character, drooling, and radiographic findings, and state the management of each"
            },
            {
              "id": "1sgz8zq",
              "legacyId": "s4-g2-i5",
              "priority": false,
              "text": "Manage croup with dexamethasone and nebulized epinephrine, and state the observation and discharge criteria"
            },
            {
              "id": "igl629",
              "legacyId": "s4-g2-i6",
              "priority": false,
              "text": "Evaluate peritonsillar and retropharyngeal abscess by presentation and imaging, and state the airway management priorities"
            }
          ]
        },
        {
          "title": "Lower respiratory disease",
          "items": [
            {
              "id": "ywk9c4",
              "legacyId": "s4-g3-i1",
              "priority": true,
              "text": "Diagnose bronchiolitis, state its typical viral causes and age distribution, and manage it with supportive care, stating which therapies (bronchodilators, corticosteroids, antibiotics) are not routinely indicated"
            },
            {
              "id": "rz0da9",
              "legacyId": "s4-g3-i2",
              "priority": false,
              "text": "Distinguish bronchiolitis, viral pneumonia, bacterial pneumonia, asthma, and foreign body aspiration in a wheezing or coughing young child"
            },
            {
              "id": "6xrrn9",
              "legacyId": "s4-g3-i3",
              "priority": true,
              "text": "Evaluate and manage asthma in a child, including severity classification, stepwise controller therapy, spacer technique, trigger avoidance, and a written asthma action plan"
            },
            {
              "id": "8ba6tu",
              "legacyId": "s4-g3-i4",
              "priority": false,
              "text": "Manage status asthmaticus, including oxygen, inhaled short-acting beta-agonists, systemic corticosteroids, magnesium sulfate, and indications for intensive care"
            },
            {
              "id": "1yy0gh6",
              "legacyId": "s4-g3-i5",
              "priority": false,
              "text": "Evaluate community-acquired pneumonia in a child, distinguishing viral from bacterial causes by age, and select empiric therapy including first-line amoxicillin for typical bacterial pneumonia"
            },
            {
              "id": "vr27pe",
              "legacyId": "s4-g3-i6",
              "priority": false,
              "text": "Recognize pneumonia complications including parapneumonic effusion, empyema, and lung abscess, and state the drainage indications"
            },
            {
              "id": "1fbhy2t",
              "legacyId": "s4-g3-i7",
              "priority": false,
              "text": "Evaluate a child with chronic cough lasting more than 4 weeks, including asthma, protracted bacterial bronchitis, gastroesophageal reflux, foreign body, and cystic fibrosis"
            }
          ]
        },
        {
          "title": "Common infections and rash",
          "items": [
            {
              "id": "ntua0c",
              "legacyId": "s4-g4-i1",
              "priority": false,
              "text": "Distinguish the exanthems of childhood by morphology, distribution, and associated features: measles, rubella, roseola, erythema infectiosum, hand-foot-and-mouth disease, and scarlet fever"
            },
            {
              "id": "u4k8ce",
              "legacyId": "s4-g4-i2",
              "priority": true,
              "text": "Evaluate a febrile child with rash, distinguishing viral exanthem, Kawasaki disease, scarlet fever, meningococcemia, and drug reaction, and state the findings that require urgent evaluation"
            },
            {
              "id": "120y3lr",
              "legacyId": "s4-g4-i3",
              "priority": false,
              "text": "Diagnose and manage cellulitis, impetigo, and abscess in a child, including MRSA risk assessment and incision and drainage indications"
            },
            {
              "id": "17wjx21",
              "legacyId": "s4-g4-i4",
              "priority": false,
              "text": "Evaluate and manage varicella and herpes zoster in children, including complications and the role of post-exposure prophylaxis in susceptible high-risk contacts"
            },
            {
              "id": "nqluo7",
              "legacyId": "s4-g4-i5",
              "priority": false,
              "text": "Diagnose and manage infectious mononucleosis, including its complications and return-to-contact-sport guidance after splenomegaly"
            },
            {
              "id": "si8q4y",
              "legacyId": "s4-g4-i6",
              "priority": false,
              "text": "Evaluate acute diarrhea in a child, distinguishing viral, bacterial, and parasitic causes, and state the indications for stool studies and antibiotics"
            },
            {
              "id": "5lpzrv",
              "legacyId": "s4-g4-i7",
              "priority": true,
              "text": "Assess and manage dehydration in a child, including oral rehydration therapy, indications for intravenous fluids, and the Holliday-Segar method for maintenance fluid calculation"
            }
          ]
        }
      ]
    },
    {
      "num": "05",
      "title": "Gastrointestinal, genitourinary and fluid disorders",
      "blurb": "Vomiting, abdominal pain, constipation, urinary tract infection, kidney disease, and fluid and electrolyte management in children.",
      "groups": [
        {
          "title": "Gastrointestinal presentations",
          "items": [
            {
              "id": "1w426jy",
              "legacyId": "s5-g1-i1",
              "priority": true,
              "text": "Evaluate vomiting in an infant, distinguishing gastroesophageal reflux from hypertrophic pyloric stenosis, malrotation with volvulus, and increased intracranial pressure by age, character of emesis, and examination"
            },
            {
              "id": "1m4xab0",
              "legacyId": "s5-g1-i2",
              "priority": false,
              "text": "Diagnose hypertrophic pyloric stenosis by presentation and ultrasound findings, and state the fluid and electrolyte correction required before surgery"
            },
            {
              "id": "1jmf44t",
              "legacyId": "s5-g1-i3",
              "priority": false,
              "text": "Recognize bilious vomiting as a surgical emergency until malrotation with volvulus is excluded"
            },
            {
              "id": "1mbnm0w",
              "legacyId": "s5-g1-i4",
              "priority": false,
              "text": "Evaluate abdominal pain in a child, distinguishing appendicitis, intussusception, constipation, mesenteric adenitis, and functional abdominal pain, and state the imaging approach for each"
            },
            {
              "id": "1fssmkl",
              "legacyId": "s5-g1-i5",
              "priority": false,
              "text": "Diagnose intussusception by presentation and ultrasound findings and state the role of air-contrast enema reduction and its contraindications"
            },
            {
              "id": "1xddun5",
              "legacyId": "s5-g1-i6",
              "priority": false,
              "text": "Evaluate constipation and encopresis in a child, distinguishing functional constipation from Hirschsprung disease, hypothyroidism, and anatomic causes"
            },
            {
              "id": "nof26b",
              "legacyId": "s5-g1-i7",
              "priority": false,
              "text": "Distinguish gastroesophageal reflux from gastroesophageal reflux disease and state the indications for acid suppression and for further evaluation"
            },
            {
              "id": "1wgzbpr",
              "legacyId": "s5-g1-i8",
              "priority": false,
              "text": "Evaluate chronic diarrhea and malabsorption, including celiac disease, cow's milk protein allergy, lactose intolerance, and cystic fibrosis, and state the diagnostic approach for each"
            },
            {
              "id": "13106ah",
              "legacyId": "s5-g1-i9",
              "priority": false,
              "text": "Diagnose and manage inflammatory bowel disease in children, distinguishing Crohn disease from ulcerative colitis, and state the growth and nutritional consequences"
            }
          ]
        },
        {
          "title": "Genitourinary and kidney disease",
          "items": [
            {
              "id": "13e7xys",
              "legacyId": "s5-g2-i1",
              "priority": true,
              "text": "Evaluate urinary tract infection in a child, including proper urine collection method by age, interpretation of urinalysis and culture, empiric therapy, and imaging indications after a first febrile infection"
            },
            {
              "id": "gjshq",
              "legacyId": "s5-g2-i2",
              "priority": false,
              "text": "Distinguish vesicoureteral reflux grades and state the current approach to prophylaxis, surveillance, and surgical referral"
            },
            {
              "id": "19js2sd",
              "legacyId": "s5-g2-i3",
              "priority": false,
              "text": "Distinguish nephrotic syndrome from nephritic syndrome by edema, proteinuria, hematuria, blood pressure, and complement levels, and state the first-line therapy for minimal change disease"
            },
            {
              "id": "o3joqj",
              "legacyId": "s5-g2-i4",
              "priority": false,
              "text": "Recognize post-streptococcal glomerulonephritis and IgA vasculitis (Henoch-Schonlein purpura) by presentation and laboratory pattern"
            },
            {
              "id": "busozs",
              "legacyId": "s5-g2-i5",
              "priority": false,
              "text": "Recognize hemolytic uremic syndrome by its triad of microangiopathic hemolytic anemia, thrombocytopenia, and acute kidney injury, and state its association with Shiga toxin-producing Escherichia coli"
            },
            {
              "id": "9kf5af",
              "legacyId": "s5-g2-i6",
              "priority": false,
              "text": "Evaluate hematuria and proteinuria in a child and state the indications for nephrology referral and renal biopsy"
            },
            {
              "id": "1mma87y",
              "legacyId": "s5-g2-i7",
              "priority": false,
              "text": "Evaluate enuresis and voiding dysfunction, distinguishing primary nocturnal enuresis from secondary causes including diabetes mellitus, urinary tract infection, and constipation"
            }
          ]
        },
        {
          "title": "Fluids, electrolytes and metabolic emergencies",
          "items": [
            {
              "id": "tx9rvy",
              "legacyId": "s5-g3-i1",
              "priority": true,
              "text": "Calculate maintenance intravenous fluids for a child using the Holliday-Segar 4-2-1 method and adjust for dehydration deficit and ongoing losses"
            },
            {
              "id": "qbotet",
              "legacyId": "s5-g3-i2",
              "priority": false,
              "text": "Manage diabetic ketoacidosis in a child, including fluid resuscitation before insulin, potassium repletion, cerebral edema monitoring, and transition to subcutaneous insulin"
            },
            {
              "id": "148y46f",
              "legacyId": "s5-g3-i3",
              "priority": false,
              "text": "Evaluate hyponatremia and hypernatremia in a child, including the causes specific to childhood and safe correction rates"
            },
            {
              "id": "195z9ok",
              "legacyId": "s5-g3-i4",
              "priority": false,
              "text": "Recognize and manage hypoglycemia in a child beyond the neonatal period, including the diagnostic evaluation for hyperinsulinism and inborn errors of metabolism"
            },
            {
              "id": "11i3nd6",
              "legacyId": "s5-g3-i5",
              "priority": false,
              "text": "Evaluate a child with metabolic acidosis, including the differential diagnosis for an elevated anion gap in childhood"
            },
            {
              "id": "mocnni",
              "legacyId": "s5-g3-i6",
              "priority": false,
              "text": "State the indications for and interpretation of a sweat chloride test and newborn screening follow-up for cystic fibrosis"
            }
          ]
        }
      ]
    },
    {
      "num": "06",
      "title": "Chronic and subspecialty conditions",
      "blurb": "Congenital heart disease, hematology and oncology, endocrinology, neurology, rheumatology, and genetic disorders of childhood.",
      "groups": [
        {
          "title": "Cardiac disease",
          "items": [
            {
              "id": "1am4l11",
              "legacyId": "s6-g1-i1",
              "priority": true,
              "text": "Distinguish acyanotic from cyanotic congenital heart disease and state the physiology, presentation, and initial management of ventricular septal defect, atrial septal defect, patent ductus arteriosus, coarctation of the aorta, tetralogy of Fallot, and transposition of the great arteries"
            },
            {
              "id": "1f09azp",
              "legacyId": "s6-g1-i2",
              "priority": false,
              "text": "Evaluate a heart murmur in a child, distinguishing innocent murmurs (Still's, venous hum, pulmonary flow murmur) from pathologic murmurs, and state the referral indications"
            },
            {
              "id": "1wanf3r",
              "legacyId": "s6-g1-i3",
              "priority": false,
              "text": "Recognize ductal-dependent systemic and pulmonary circulation and state the role of prostaglandin E1 in maintaining ductal patency"
            },
            {
              "id": "a207md",
              "legacyId": "s6-g1-i4",
              "priority": false,
              "text": "Evaluate chest pain and syncope in a child, distinguishing benign causes from hypertrophic cardiomyopathy, anomalous coronary artery, long QT syndrome, and myocarditis"
            },
            {
              "id": "qicaiv",
              "legacyId": "s6-g1-i5",
              "priority": false,
              "text": "Diagnose and manage Kawasaki disease, including the clinical criteria, incomplete Kawasaki disease, timely intravenous immunoglobulin therapy, aspirin dosing, and echocardiographic surveillance for coronary artery aneurysm"
            },
            {
              "id": "t34t9s",
              "legacyId": "s6-g1-i6",
              "priority": false,
              "text": "Recognize acute rheumatic fever by the Jones criteria and state the secondary prophylaxis regimen"
            }
          ]
        },
        {
          "title": "Hematology and oncology",
          "items": [
            {
              "id": "ly8hgu",
              "legacyId": "s6-g2-i1",
              "priority": true,
              "text": "Evaluate anemia in a child by age and mean corpuscular volume, distinguishing iron deficiency, thalassemia trait, lead poisoning, hemolysis, and anemia of chronic disease"
            },
            {
              "id": "15bhxs4",
              "legacyId": "s6-g2-i2",
              "priority": false,
              "text": "Diagnose and manage iron deficiency anemia, including dietary causes, treatment dosing, and expected reticulocyte response"
            },
            {
              "id": "11z1x5l",
              "legacyId": "s6-g2-i3",
              "priority": false,
              "text": "Recognize sickle cell disease complications: vaso-occlusive crisis, acute chest syndrome, splenic sequestration, stroke, and aplastic crisis, and state the roles of penicillin prophylaxis, hydroxyurea, and transcranial Doppler screening"
            },
            {
              "id": "wailbq",
              "legacyId": "s6-g2-i4",
              "priority": false,
              "text": "Evaluate thrombocytopenia in a child, distinguishing immune thrombocytopenia from leukemia, aplastic anemia, and hemolytic uremic syndrome"
            },
            {
              "id": "1a7j23s",
              "legacyId": "s6-g2-i5",
              "priority": false,
              "text": "Recognize the presentation of childhood leukemia, including acute lymphoblastic leukemia, and state the findings that require urgent referral"
            },
            {
              "id": "1vt8vm9",
              "legacyId": "s6-g2-i6",
              "priority": false,
              "text": "Evaluate lymphadenopathy in a child, distinguishing reactive, infectious, and malignant causes, and state the indications for biopsy"
            },
            {
              "id": "hkxizd",
              "legacyId": "s6-g2-i7",
              "priority": false,
              "text": "Recognize oncologic emergencies in children, including tumor lysis syndrome, spinal cord compression, and superior mediastinal syndrome"
            }
          ]
        },
        {
          "title": "Endocrine and metabolic",
          "items": [
            {
              "id": "1hhy0ww",
              "legacyId": "s6-g3-i1",
              "priority": true,
              "text": "Diagnose type 1 diabetes mellitus in a child, including its presentation in diabetic ketoacidosis, and distinguish it from type 2 diabetes mellitus in adolescents"
            },
            {
              "id": "dielb2",
              "legacyId": "s6-g3-i2",
              "priority": false,
              "text": "Manage type 1 diabetes in a child, including basal-bolus insulin regimens, hypoglycemia management, sick-day rules, and screening for associated autoimmune conditions"
            },
            {
              "id": "1el0wh4",
              "legacyId": "s6-g3-i3",
              "priority": false,
              "text": "Evaluate congenital hypothyroidism detected by newborn screening and state the treatment and monitoring"
            },
            {
              "id": "1o37fdb",
              "legacyId": "s6-g3-i4",
              "priority": false,
              "text": "Evaluate thyroid disorders in children, including Hashimoto thyroiditis and Graves disease, by presentation and laboratory pattern"
            },
            {
              "id": "1y02dpf",
              "legacyId": "s6-g3-i5",
              "priority": false,
              "text": "Evaluate short stature and growth hormone deficiency, including the role of bone age radiography and provocative growth hormone testing"
            },
            {
              "id": "1n2zlhi",
              "legacyId": "s6-g3-i6",
              "priority": false,
              "text": "Recognize adrenal insufficiency in a child, including congenital adrenal hyperplasia, and state the stress-dosing principles"
            },
            {
              "id": "ti88e2",
              "legacyId": "s6-g3-i7",
              "priority": false,
              "text": "Recognize inborn errors of metabolism by presentation in the neonatal period and beyond, including hyperammonemia, hypoglycemia, and developmental regression"
            }
          ]
        },
        {
          "title": "Neurology and development",
          "items": [
            {
              "id": "4kefv4",
              "legacyId": "s6-g4-i1",
              "priority": true,
              "text": "Evaluate seizures in a child, distinguishing febrile seizures, focal seizures, generalized seizures, and absence seizures, and state the first-line therapy for status epilepticus"
            },
            {
              "id": "1b9m6gw",
              "legacyId": "s6-g4-i2",
              "priority": false,
              "text": "Evaluate headache in a child, distinguishing migraine, tension-type headache, and secondary causes including increased intracranial pressure, and state the red flags requiring imaging"
            },
            {
              "id": "lv9lh5",
              "legacyId": "s6-g4-i3",
              "priority": false,
              "text": "Recognize cerebral palsy by type and distribution, and describe its associated comorbidities including intellectual disability, epilepsy, and feeding difficulties"
            },
            {
              "id": "1s2fy1v",
              "legacyId": "s6-g4-i4",
              "priority": false,
              "text": "Evaluate hypotonia in an infant, distinguishing central from peripheral causes"
            },
            {
              "id": "1378dvd",
              "legacyId": "s6-g4-i5",
              "priority": false,
              "text": "Evaluate developmental regression in a child and state the urgent evaluation for neurodegenerative and metabolic causes"
            },
            {
              "id": "4v88ao",
              "legacyId": "s6-g4-i6",
              "priority": false,
              "text": "Recognize tic disorders and Tourette syndrome and distinguish tics from seizures and stereotypies"
            }
          ]
        },
        {
          "title": "Rheumatology, allergy and genetics",
          "items": [
            {
              "id": "1uv6udb",
              "legacyId": "s6-g5-i1",
              "priority": false,
              "text": "Evaluate arthritis in a child, distinguishing juvenile idiopathic arthritis subtypes from septic arthritis, reactive arthritis, and malignancy, and state why septic arthritis must be excluded first in monoarthritis"
            },
            {
              "id": "8yn0ns",
              "legacyId": "s6-g5-i2",
              "priority": false,
              "text": "Recognize systemic lupus erythematosus in an adolescent and distinguish it from other causes of fever, rash, and cytopenias"
            },
            {
              "id": "vn36yl",
              "legacyId": "s6-g5-i3",
              "priority": false,
              "text": "Evaluate and manage atopic dermatitis, including skin care, topical therapy, and trigger avoidance"
            },
            {
              "id": "12ttgc0",
              "legacyId": "s6-g5-i4",
              "priority": false,
              "text": "Evaluate food allergy in a child, distinguishing IgE-mediated allergy from food intolerance, and state the indications for epinephrine autoinjector prescription and an allergy action plan"
            },
            {
              "id": "1nj1uk5",
              "legacyId": "s6-g5-i5",
              "priority": false,
              "text": "Recognize anaphylaxis in a child and state the first-line treatment and observation period"
            },
            {
              "id": "ndrshu",
              "legacyId": "s6-g5-i6",
              "priority": false,
              "text": "Evaluate a child with dysmorphic features, distinguishing chromosomal disorders including Down syndrome, Turner syndrome, and 22q11.2 deletion syndrome, and state the indications for chromosomal microarray"
            },
            {
              "id": "b76hem",
              "legacyId": "s6-g5-i7",
              "priority": false,
              "text": "Construct a three-generation pedigree and state when genetic referral is indicated"
            }
          ]
        }
      ]
    },
    {
      "num": "07",
      "title": "Adolescent, behavioral health, data and procedures",
      "blurb": "Adolescent medicine, behavioral and mental health, interpretation of pediatric data, procedures to observe or assist, and clinical decision-making.",
      "groups": [
        {
          "title": "Adolescent medicine",
          "items": [
            {
              "id": "pgumid",
              "legacyId": "s7-g1-i1",
              "priority": true,
              "text": "Conduct a confidential adolescent interview using HEADSS and counsel on the limits of confidentiality, including harm to self or others and abuse"
            },
            {
              "id": "3t7cxw",
              "legacyId": "s7-g1-i2",
              "priority": false,
              "text": "Evaluate pubertal disorders, distinguishing precocious puberty, delayed puberty, and normal variants, and state the initial evaluation for each"
            },
            {
              "id": "1taovr2",
              "legacyId": "s7-g1-i3",
              "priority": false,
              "text": "Evaluate menstrual disorders in adolescents, including primary and secondary amenorrhea, dysmenorrhea, and abnormal uterine bleeding"
            },
            {
              "id": "9eejim",
              "legacyId": "s7-g1-i4",
              "priority": false,
              "text": "Evaluate and manage sexually transmitted infections in adolescents, including screening recommendations, treatment, and partner services"
            },
            {
              "id": "152ek1q",
              "legacyId": "s7-g1-i5",
              "priority": false,
              "text": "Counsel an adolescent on contraception, comparing efficacy, adherence demands, and non-contraceptive benefits of available methods"
            },
            {
              "id": "17jul5x",
              "legacyId": "s7-g1-i6",
              "priority": false,
              "text": "Evaluate acne in an adolescent, including stepwise therapy and the monitoring requirements for isotretinoin"
            },
            {
              "id": "v7i8qj",
              "legacyId": "s7-g1-i7",
              "priority": false,
              "text": "Evaluate an adolescent with chest pain, syncope, or palpitations and distinguish benign causes from cardiac causes requiring referral"
            }
          ]
        },
        {
          "title": "Behavioral and mental health",
          "items": [
            {
              "id": "fiv65v",
              "legacyId": "s7-g2-i1",
              "priority": true,
              "text": "Evaluate attention-deficit/hyperactivity disorder using diagnostic criteria and collateral information from home and school, and state the roles of behavioral therapy and stimulant medication"
            },
            {
              "id": "1p96mhu",
              "legacyId": "s7-g2-i2",
              "priority": false,
              "text": "Screen an adolescent for depression, anxiety, and suicidality using validated instruments, and state the safety planning and referral steps for a positive screen"
            },
            {
              "id": "oy5nm5",
              "legacyId": "s7-g2-i3",
              "priority": false,
              "text": "Evaluate anxiety disorders in children and adolescents and state the first-line treatment approach"
            },
            {
              "id": "mnfg4u",
              "legacyId": "s7-g2-i4",
              "priority": false,
              "text": "Recognize eating disorders in adolescents, including anorexia nervosa and bulimia nervosa, and state the medical complications and refeeding principles"
            },
            {
              "id": "nvirrv",
              "legacyId": "s7-g2-i5",
              "priority": false,
              "text": "Evaluate substance use in an adolescent, including screening, brief intervention, and referral, and state the confidentiality considerations"
            },
            {
              "id": "1ovq3oj",
              "legacyId": "s7-g2-i6",
              "priority": false,
              "text": "Evaluate school problems in a child, distinguishing learning disability, intellectual disability, attention-deficit/hyperactivity disorder, vision or hearing impairment, and psychosocial stressors"
            },
            {
              "id": "z2kdhw",
              "legacyId": "s7-g2-i7",
              "priority": false,
              "text": "Recognize bullying, including cyberbullying, and its health consequences, and counsel on intervention and support"
            }
          ]
        },
        {
          "title": "Interpret independently",
          "items": [
            {
              "id": "twekab",
              "legacyId": "s7-g3-i1",
              "priority": true,
              "text": "Interpret a complete blood count in a child using age-specific reference ranges, including the differential diagnosis for leukocytosis, leukopenia, and eosinophilia"
            },
            {
              "id": "r05yki",
              "legacyId": "s7-g3-i2",
              "priority": false,
              "text": "Interpret serum electrolytes, renal and liver function tests, and blood gas results in a child, accounting for age-specific norms"
            },
            {
              "id": "11u5mlo",
              "legacyId": "s7-g3-i3",
              "priority": false,
              "text": "Interpret a urinalysis and urine culture in a child, distinguishing contamination from true infection"
            },
            {
              "id": "iw4gaq",
              "legacyId": "s7-g3-i4",
              "priority": false,
              "text": "Interpret a chest radiograph in a child, identifying pneumonia, bronchiolitis, foreign body, pneumothorax, and cardiac silhouette abnormalities"
            },
            {
              "id": "i16yed",
              "legacyId": "s7-g3-i5",
              "priority": false,
              "text": "Interpret a skeletal survey in the evaluation of suspected physical abuse and state its indications"
            },
            {
              "id": "5hfx4k",
              "legacyId": "s7-g3-i6",
              "priority": true,
              "text": "Calculate weight-based medication doses for a child, including maximum doses and the common dosing intervals for acetaminophen and ibuprofen, and verify the calculation independently before ordering"
            },
            {
              "id": "1093zmc",
              "legacyId": "s7-g3-i7",
              "priority": false,
              "text": "Calculate body surface area-based dosing when indicated and state which drugs require it"
            }
          ]
        },
        {
          "title": "Observe or assist, stating for each the indications, contraindications and three most common complications",
          "items": [
            {
              "id": "2dc83b",
              "legacyId": "s7-g4-i1",
              "priority": false,
              "text": "Lumbar puncture in an infant and child, including positioning and cerebrospinal fluid collection"
            },
            {
              "id": "c32htn",
              "legacyId": "s7-g4-i2",
              "priority": false,
              "text": "Bladder catheterization for urine collection"
            },
            {
              "id": "c8h1o3",
              "legacyId": "s7-g4-i3",
              "priority": false,
              "text": "Peripheral intravenous catheter placement and venipuncture in a child"
            },
            {
              "id": "1ky16hq",
              "legacyId": "s7-g4-i4",
              "priority": false,
              "text": "Neonatal circumcision counseling and the procedure itself"
            },
            {
              "id": "1r753xr",
              "legacyId": "s7-g4-i5",
              "priority": false,
              "text": "Suprapubic bladder aspiration"
            },
            {
              "id": "z1krfw",
              "legacyId": "s7-g4-i6",
              "priority": false,
              "text": "Nasogastric tube placement in a child"
            },
            {
              "id": "17o7aaq",
              "legacyId": "s7-g4-i7",
              "priority": false,
              "text": "Incision and drainage of a skin abscess"
            }
          ]
        },
        {
          "title": "Decision-making and child safety",
          "items": [
            {
              "id": "81jwko",
              "legacyId": "s7-g5-i1",
              "priority": false,
              "text": "Identify the next appropriate step in evaluation or management of a pediatric patient, which may differ from establishing the final diagnosis"
            },
            {
              "id": "q81rfp",
              "legacyId": "s7-g5-i2",
              "priority": false,
              "text": "Apply the sequence of stabilization, diagnosis, and treatment, and identify the conditions in which empiric treatment precedes diagnostic confirmation, including bacterial meningitis, septic shock, and anaphylaxis"
            },
            {
              "id": "l7q3kp",
              "legacyId": "s7-g5-i3",
              "priority": false,
              "text": "Determine whether diagnostic delay risks irreversible harm when choosing between confirmatory testing and empiric therapy in a child"
            },
            {
              "id": "1f8k5ah",
              "legacyId": "s7-g5-i4",
              "priority": false,
              "text": "State the criteria for admission versus outpatient management for common pediatric conditions, including bronchiolitis, pneumonia, dehydration, and febrile infants"
            },
            {
              "id": "12gg4nu",
              "legacyId": "s7-g5-i5",
              "priority": false,
              "text": "Recognize the indications for transfer to a pediatric intensive care unit"
            },
            {
              "id": "1vicng3",
              "legacyId": "s7-g5-i6",
              "priority": false,
              "text": "State the major adverse effects of commonly prescribed pediatric drugs: amoxicillin rash versus allergy, corticosteroid effects on growth, stimulant effects on appetite and growth, isotretinoin teratogenicity, and valproate hepatotoxicity and teratogenicity"
            },
            {
              "id": "wpfiwf",
              "legacyId": "s7-g5-i7",
              "priority": false,
              "text": "Counsel on prevention of common childhood injuries by age, including drowning, burns, falls, motor vehicle injury, and firearm injury"
            },
            {
              "id": "slkd2h",
              "legacyId": "s7-g5-i8",
              "priority": false,
              "text": "State the vaccination and antimicrobial prophylaxis requirements of asplenic and immunocompromised children"
            }
          ]
        }
      ]
    }
  ]
};
