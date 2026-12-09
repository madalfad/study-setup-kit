export type Objective = { id: string; legacyId: string; priority: boolean; text: string };
export type ObjectiveGroup = { title: string; items: Objective[] };
export type ObjectiveSection = { num: string; title: string; blurb: string; groups: ObjectiveGroup[] };

export const catalog: { name: string; short: string; sections: ObjectiveSection[] } = {
  "name": "Internal Medicine",
  "short": "IM",
  "sections": [
    {
      "num": "01",
      "title": "Clinical skills",
      "blurb": "History taking, physical examination, clinical reasoning, documentation and professionalism.",
      "groups": [
        {
          "title": "History and physical examination",
          "items": [
            {
              "id": "bld5rc",
              "legacyId": "s1-g1-i1",
              "priority": true,
              "text": "Obtain a complete history and physical examination on a newly admitted patient within 40 minutes, including functional and activities-of-daily-living assessment, social determinants of health, and medication reconciliation from at least two sources"
            },
            {
              "id": "19nit5k",
              "legacyId": "s1-g1-i2",
              "priority": false,
              "text": "Elicit and characterize a chief complaint using a structured framework (onset, location, duration, character, aggravating and alleviating factors, radiation, timing, severity) without the use of leading questions"
            },
            {
              "id": "cjko75",
              "legacyId": "s1-g1-i3",
              "priority": true,
              "text": "Perform and document a focused cardiovascular examination, including jugular venous pressure estimation at 45°, localization of the point of maximal impulse, characterization of murmurs by timing, radiation and response to maneuvers, and identification of S3 and S4"
            },
            {
              "id": "ezce1b",
              "legacyId": "s1-g1-i4",
              "priority": false,
              "text": "Perform a pulmonary examination distinguishing fine from coarse crackles, wheeze, rhonchi and pleural rub, and use percussion, tactile fremitus and breath sounds to differentiate consolidation, effusion and pneumothorax"
            },
            {
              "id": "1l0fpwk",
              "legacyId": "s1-g1-i5",
              "priority": false,
              "text": "Perform an abdominal examination including liver span, splenic percussion, shifting dullness or fluid wave, and Murphy's sign"
            },
            {
              "id": "g24ejk",
              "legacyId": "s1-g1-i6",
              "priority": false,
              "text": "Assess volume status using jugular venous pressure, orthostatic vital signs, mucous membranes, skin turgor, peripheral edema and daily weights, and document whether the patient is hypovolemic, euvolemic or hypervolemic"
            },
            {
              "id": "1i50rgr",
              "legacyId": "s1-g1-i7",
              "priority": false,
              "text": "Perform a screening neurologic examination and a diabetic foot examination including monofilament testing, vibration sense, pulses and skin inspection"
            },
            {
              "id": "4oua5r",
              "legacyId": "s1-g1-i8",
              "priority": false,
              "text": "State the diagnostic accuracy of common physical findings, including the likelihood ratio of elevated jugular venous pressure for heart failure and of unilateral leg swelling for deep vein thrombosis"
            }
          ]
        },
        {
          "title": "Clinical reasoning",
          "items": [
            {
              "id": "6ih4q3",
              "legacyId": "s1-g2-i1",
              "priority": true,
              "text": "Construct a prioritized and complete problem list, stating each problem at the level of diagnostic certainty supported by the available data"
            },
            {
              "id": "1ps5sxe",
              "legacyId": "s1-g2-i2",
              "priority": true,
              "text": "Generate a differential diagnosis using at least two organizing frameworks, such as anatomic, pathophysiologic or organ-system based"
            },
            {
              "id": "1ak53gx",
              "legacyId": "s1-g2-i3",
              "priority": false,
              "text": "For each differential diagnosis, identify the most likely diagnosis, the diagnosis that must not be missed, and the most treatable diagnosis"
            },
            {
              "id": "c7icn6",
              "legacyId": "s1-g2-i4",
              "priority": false,
              "text": "Estimate pretest probability and describe how a test result alters it, applying sensitivity, specificity, positive and negative predictive value and likelihood ratios"
            },
            {
              "id": "1p6pdqe",
              "legacyId": "s1-g2-i5",
              "priority": false,
              "text": "Identify anchoring, availability, premature closure and confirmation bias in clinical reasoning, and apply a debiasing strategy to a specific patient"
            },
            {
              "id": "g03vn8",
              "legacyId": "s1-g2-i6",
              "priority": false,
              "text": "State how the result of each ordered test will change management, and identify tests that will not"
            }
          ]
        },
        {
          "title": "Documentation and communication",
          "items": [
            {
              "id": "1w32a66",
              "legacyId": "s1-g3-i1",
              "priority": true,
              "text": "Write an admission history and physical with an assessment and plan organized by problem, each problem beginning with a one-line synthesis of the relevant findings"
            },
            {
              "id": "3w9bwi",
              "legacyId": "s1-g3-i2",
              "priority": true,
              "text": "Write a daily progress note whose assessment documents the change in the patient's condition since the previous day"
            },
            {
              "id": "1wdcrg3",
              "legacyId": "s1-g3-i3",
              "priority": false,
              "text": "Present a newly admitted patient in 5 to 7 minutes, including a one-line summary, history of present illness, pertinent positives and negatives, examination, data, and assessment and plan by problem"
            },
            {
              "id": "qmo7u7",
              "legacyId": "s1-g3-i4",
              "priority": false,
              "text": "Present an established patient on rounds in 90 seconds or less, including overnight events, current status and the plan for the day"
            },
            {
              "id": "1fby9zi",
              "legacyId": "s1-g3-i5",
              "priority": true,
              "text": "Write a discharge summary documenting the reason for admission, hospital course by problem, discharge medications with changes identified, pending results and follow-up arrangements"
            },
            {
              "id": "eqv6dq",
              "legacyId": "s1-g3-i6",
              "priority": false,
              "text": "Give and receive a structured handoff using I-PASS or an equivalent format, including illness severity and anticipated contingencies"
            },
            {
              "id": "17xx6eg",
              "legacyId": "s1-g3-i7",
              "priority": false,
              "text": "Explain a diagnosis and treatment plan at a sixth-grade reading level and confirm comprehension using teach-back"
            }
          ]
        },
        {
          "title": "Professionalism, ethics and systems",
          "items": [
            {
              "id": "frz6t6",
              "legacyId": "s1-g4-i1",
              "priority": false,
              "text": "Assess decision-making capacity using understanding, appreciation, reasoning and expression of a choice, and distinguish capacity from legal competence"
            },
            {
              "id": "bptlur",
              "legacyId": "s1-g4-i2",
              "priority": false,
              "text": "Conduct a goals-of-care discussion, distinguish do-not-resuscitate and do-not-intubate orders from comfort-focused care, and distinguish withdrawing from withholding treatment"
            },
            {
              "id": "10c3uqa",
              "legacyId": "s1-g4-i3",
              "priority": false,
              "text": "Identify the surrogate decision-maker hierarchy and apply the substituted judgment and best-interest standards"
            },
            {
              "id": "ddgsi8",
              "legacyId": "s1-g4-i4",
              "priority": false,
              "text": "State hospice eligibility criteria and the palliative regimens for pain, dyspnea, nausea and secretions"
            },
            {
              "id": "rvlhhc",
              "legacyId": "s1-g4-i5",
              "priority": false,
              "text": "Use a professional interpreter appropriately and state why a family member should not serve in that role"
            },
            {
              "id": "ec8d75",
              "legacyId": "s1-g4-i6",
              "priority": false,
              "text": "Describe the process for reporting a patient safety event and distinguish an error, a near miss and an adverse event"
            },
            {
              "id": "zwbt4n",
              "legacyId": "s1-g4-i7",
              "priority": false,
              "text": "Identify at least three cost-conscious care decisions made during the rotation and the reasoning behind each"
            }
          ]
        }
      ]
    },
    {
      "num": "02",
      "title": "Cardiovascular",
      "blurb": "Chest pain, heart failure, arrhythmia, hypertension, and valvular and vascular disease.",
      "groups": [
        {
          "title": "Chest pain",
          "items": [
            {
              "id": "1sbgqfp",
              "legacyId": "s2-g1-i1",
              "priority": true,
              "text": "Distinguish acute coronary syndrome, pulmonary embolism, aortic dissection, pericarditis, myocarditis, esophageal spasm, gastroesophageal reflux disease, musculoskeletal pain and pneumothorax by history, examination and initial diagnostic data"
            },
            {
              "id": "marm0g",
              "legacyId": "s2-g1-i2",
              "priority": false,
              "text": "Identify ST-elevation myocardial infarction by territory (anterior, inferior, lateral, posterior with leads V7 to V9, right ventricular with lead V4R) and recognize its equivalents, including new left bundle branch block with Sgarbossa criteria, de Winter T waves and the Wellens pattern"
            },
            {
              "id": "1hzesiy",
              "legacyId": "s2-g1-i3",
              "priority": false,
              "text": "Describe troponin release kinetics and distinguish type 1 myocardial infarction, type 2 myocardial infarction from demand ischemia, and non-ischemic elevation in myocarditis, pulmonary embolism, sepsis, chronic kidney disease and tachyarrhythmia"
            },
            {
              "id": "1bjnhd6",
              "legacyId": "s2-g1-i4",
              "priority": false,
              "text": "Apply the HEART, TIMI and GRACE scores, and the Wells criteria and PERC rule for pulmonary embolism"
            },
            {
              "id": "3jrgz8",
              "legacyId": "s2-g1-i5",
              "priority": false,
              "text": "Initiate management of acute coronary syndrome with aspirin, a P2Y12 inhibitor, anticoagulation, a beta-blocker, a high-intensity statin and nitrates, and state the contraindications to each, including phosphodiesterase-5 inhibitor use and right ventricular infarction"
            },
            {
              "id": "12gm7wa",
              "legacyId": "s2-g1-i6",
              "priority": false,
              "text": "State door-to-balloon and door-to-needle time targets and the indications for fibrinolysis compared with transfer for percutaneous coronary intervention"
            },
            {
              "id": "epkx58",
              "legacyId": "s2-g1-i7",
              "priority": false,
              "text": "Identify the mechanical complications of myocardial infarction by time of onset: papillary muscle rupture, ventricular septal defect, free wall rupture, Dressler syndrome, left ventricular aneurysm and mural thrombus"
            }
          ]
        },
        {
          "title": "Heart failure",
          "items": [
            {
              "id": "4y4l1e",
              "legacyId": "s2-g2-i1",
              "priority": true,
              "text": "Distinguish heart failure with reduced, mildly reduced and preserved ejection fraction and state where management differs"
            },
            {
              "id": "1fglp6p",
              "legacyId": "s2-g2-i2",
              "priority": false,
              "text": "Classify heart failure by NYHA functional class and ACC/AHA stage and state the purpose of each classification"
            },
            {
              "id": "hufs4t",
              "legacyId": "s2-g2-i3",
              "priority": false,
              "text": "Generate a differential diagnosis for acute decompensation, including nonadherence, ischemia, arrhythmia, infection, anemia, thyroid disease, NSAID use and disease progression"
            },
            {
              "id": "r4g9g9",
              "legacyId": "s2-g2-i4",
              "priority": false,
              "text": "Interpret BNP and NT-proBNP, including conditions that raise them independent of heart failure (atrial fibrillation, renal failure, advanced age) and obesity, which lowers them"
            },
            {
              "id": "1isb2p8",
              "legacyId": "s2-g2-i5",
              "priority": true,
              "text": "State the components of guideline-directed medical therapy for heart failure with reduced ejection fraction and the mortality benefit of each: an angiotensin receptor-neprilysin inhibitor, ACE inhibitor or angiotensin receptor blocker; an evidence-based beta-blocker; a mineralocorticoid receptor antagonist; and an SGLT2 inhibitor, with hydralazine and nitrate therapy in self-identified Black patients and diuretics for symptom control"
            },
            {
              "id": "1kbznbs",
              "legacyId": "s2-g2-i6",
              "priority": false,
              "text": "State the indications for implantable cardioverter-defibrillator and cardiac resynchronization therapy"
            },
            {
              "id": "2fzg40",
              "legacyId": "s2-g2-i7",
              "priority": false,
              "text": "Manage acute decompensated heart failure by determining the congestion and perfusion profile, dosing intravenous loop diuretics, identifying diuretic resistance, and recognizing cardiogenic shock requiring inotropic support"
            }
          ]
        },
        {
          "title": "Arrhythmias",
          "items": [
            {
              "id": "1lfevw1",
              "legacyId": "s2-g3-i1",
              "priority": false,
              "text": "Interpret an electrocardiogram systematically: rate, rhythm, axis, intervals, hypertrophy, ischemia and infarction, and chamber abnormality"
            },
            {
              "id": "147x8iw",
              "legacyId": "s2-g3-i2",
              "priority": false,
              "text": "Distinguish atrial fibrillation, atrial flutter, atrioventricular nodal reentrant tachycardia, atrial tachycardia and multifocal atrial tachycardia"
            },
            {
              "id": "n64qnr",
              "legacyId": "s2-g3-i3",
              "priority": true,
              "text": "Manage atrial fibrillation, comparing rate and rhythm control and applying the CHA₂DS₂-VASc and HAS-BLED scores to the anticoagulation decision, including the indications for warfarin rather than a direct oral anticoagulant (mechanical valve, moderate to severe mitral stenosis)"
            },
            {
              "id": "ub1lvg",
              "legacyId": "s2-g3-i4",
              "priority": false,
              "text": "State the timing requirements for cardioversion and the role of transesophageal echocardiography"
            },
            {
              "id": "1lg2g6y",
              "legacyId": "s2-g3-i5",
              "priority": false,
              "text": "Distinguish first-degree, Mobitz type I, Mobitz type II and third-degree atrioventricular block and state which require pacing"
            },
            {
              "id": "1tspxmn",
              "legacyId": "s2-g3-i6",
              "priority": false,
              "text": "Distinguish ventricular tachycardia from supraventricular tachycardia with aberrancy and manage stable and unstable wide-complex tachycardia"
            },
            {
              "id": "1lt349k",
              "legacyId": "s2-g3-i7",
              "priority": false,
              "text": "Identify congenital and drug-induced long QT syndrome, torsades de pointes, Brugada syndrome and Wolff-Parkinson-White syndrome, and state which atrioventricular nodal blocking agents are contraindicated in Wolff-Parkinson-White syndrome with atrial fibrillation"
            }
          ]
        },
        {
          "title": "Hypertension",
          "items": [
            {
              "id": "1myxeym",
              "legacyId": "s2-g4-i1",
              "priority": false,
              "text": "Apply current staging thresholds, confirm the diagnosis with out-of-office measurement, and identify white-coat and masked hypertension"
            },
            {
              "id": "4q0oie",
              "legacyId": "s2-g4-i2",
              "priority": true,
              "text": "Evaluate secondary causes of hypertension when indicated, including primary aldosteronism using the aldosterone-to-renin ratio, renovascular disease, pheochromocytoma, Cushing syndrome, obstructive sleep apnea, thyroid disease, coarctation of the aorta and medication-induced causes"
            },
            {
              "id": "1f0dtsc",
              "legacyId": "s2-g4-i3",
              "priority": false,
              "text": "Select first-line antihypertensive therapy by comorbidity: an ACE inhibitor or angiotensin receptor blocker in diabetes or chronic kidney disease with albuminuria, guideline-directed therapy in heart failure, a beta-blocker after myocardial infarction, and a thiazide or calcium channel blocker in Black patients without those indications"
            },
            {
              "id": "41tev6",
              "legacyId": "s2-g4-i4",
              "priority": true,
              "text": "Distinguish hypertensive urgency from hypertensive emergency by the presence of end-organ damage, and state the rate limits and preferred agents for blood pressure reduction in aortic dissection, intracerebral hemorrhage, ischemic stroke, eclampsia and pulmonary edema"
            }
          ]
        },
        {
          "title": "Valvular disease, lipids and vascular",
          "items": [
            {
              "id": "114puz",
              "legacyId": "s2-g5-i1",
              "priority": false,
              "text": "Identify aortic stenosis, aortic regurgitation, mitral regurgitation and mitral stenosis by murmur characteristics and response to dynamic maneuvers"
            },
            {
              "id": "bi2xx7",
              "legacyId": "s2-g5-i2",
              "priority": false,
              "text": "State the symptomatic triad of aortic stenosis and its prognostic implications, and list the indications for intervention in aortic stenosis and mitral regurgitation"
            },
            {
              "id": "wuwgyo",
              "legacyId": "s2-g5-i3",
              "priority": false,
              "text": "Distinguish hypertrophic cardiomyopathy from aortic stenosis by the response of the murmur to maneuvers"
            },
            {
              "id": "1k2rab6",
              "legacyId": "s2-g5-i4",
              "priority": false,
              "text": "Apply the modified Duke criteria for infective endocarditis and state the indications for antibiotic prophylaxis"
            },
            {
              "id": "g4lzy6",
              "legacyId": "s2-g5-i5",
              "priority": true,
              "text": "Assign statin intensity by the four benefit groups, interpret atherosclerotic cardiovascular disease risk estimation, state the indications for ezetimibe and PCSK9 inhibitors, and manage severe hypertriglyceridemia"
            },
            {
              "id": "4teqg7",
              "legacyId": "s2-g5-i6",
              "priority": false,
              "text": "Diagnose peripheral arterial disease using the ankle-brachial index, including falsely elevated values from non-compressible vessels, and distinguish claudication from spinal stenosis and venous insufficiency"
            },
            {
              "id": "1cwv34t",
              "legacyId": "s2-g5-i7",
              "priority": false,
              "text": "State the screening indications for abdominal aortic aneurysm and describe the presentation and management of aortic dissection"
            }
          ]
        }
      ]
    },
    {
      "num": "03",
      "title": "Pulmonary, renal and critical care",
      "blurb": "Respiratory disease, acid–base and electrolyte disorders, kidney disease and critical illness.",
      "groups": [
        {
          "title": "Dyspnea and cough",
          "items": [
            {
              "id": "12ed4mv",
              "legacyId": "s3-g1-i1",
              "priority": false,
              "text": "Generate a differential diagnosis for acute and chronic dyspnea spanning cardiac, pulmonary, hematologic, metabolic, neuromuscular and psychogenic causes"
            },
            {
              "id": "2ucd5s",
              "legacyId": "s3-g1-i2",
              "priority": false,
              "text": "Evaluate chronic cough lasting more than 8 weeks, including upper airway cough syndrome, asthma and cough-variant asthma, gastroesophageal reflux disease and ACE inhibitor use, and state the indications for imaging"
            },
            {
              "id": "3j551y",
              "legacyId": "s3-g1-i3",
              "priority": false,
              "text": "State the limitations of pulse oximetry, calculate and interpret the alveolar-arterial gradient, and classify hypoxemia by mechanism"
            }
          ]
        },
        {
          "title": "Obstructive lung disease",
          "items": [
            {
              "id": "xjmp8",
              "legacyId": "s3-g2-i1",
              "priority": false,
              "text": "Interpret spirometry to distinguish obstruction from restriction, assess bronchodilator response, and use the diffusing capacity to differentiate emphysema, interstitial disease and pulmonary vascular disease"
            },
            {
              "id": "1sf1qxo",
              "legacyId": "s3-g2-i2",
              "priority": false,
              "text": "Stage chronic obstructive pulmonary disease and select therapy by symptom burden and exacerbation history, including the increased pneumonia risk associated with inhaled corticosteroids"
            },
            {
              "id": "97kyey",
              "legacyId": "s3-g2-i3",
              "priority": true,
              "text": "Manage a chronic obstructive pulmonary disease exacerbation with bronchodilators, systemic corticosteroids and antibiotics when indicated, and state the indications and contraindications for non-invasive ventilation"
            },
            {
              "id": "10m4qes",
              "legacyId": "s3-g2-i4",
              "priority": false,
              "text": "State the interventions that reduce mortality in chronic obstructive pulmonary disease: smoking cessation, long-term oxygen therapy in qualifying hypoxemia, and lung volume reduction in selected patients"
            },
            {
              "id": "r01lsb",
              "legacyId": "s3-g2-i5",
              "priority": false,
              "text": "Classify asthma severity and control, apply stepwise therapy, and identify features suggesting allergic bronchopulmonary aspergillosis, eosinophilic granulomatosis with polyangiitis or vocal cord dysfunction"
            },
            {
              "id": "1dybjyz",
              "legacyId": "s3-g2-i6",
              "priority": false,
              "text": "Manage status asthmaticus and identify impending respiratory failure, including a normalizing pCO₂ and diminished breath sounds"
            }
          ]
        },
        {
          "title": "Pulmonary vascular, infectious, interstitial and neoplastic",
          "items": [
            {
              "id": "12nuf1m",
              "legacyId": "s3-g3-i1",
              "priority": true,
              "text": "Diagnose pulmonary embolism: stratify risk, select among D-dimer, computed tomography pulmonary angiography and ventilation-perfusion scanning, identify massive and submassive embolism requiring thrombolysis, and select anticoagulation and duration according to provoked, unprovoked or malignancy-associated status"
            },
            {
              "id": "1x3rulx",
              "legacyId": "s3-g3-i2",
              "priority": false,
              "text": "Distinguish community-acquired, hospital-acquired and ventilator-associated pneumonia from aspiration pneumonia and pneumonitis, apply CURB-65 or the Pneumonia Severity Index to the site-of-care decision, and select empiric therapy accounting for MRSA and Pseudomonas risk"
            },
            {
              "id": "zwj3tl",
              "legacyId": "s3-g3-i3",
              "priority": false,
              "text": "Identify pathogen-specific clinical features, including Legionella with hyponatremia and gastrointestinal symptoms, Klebsiella in alcohol use disorder, and Pneumocystis jirovecii with elevated lactate dehydrogenase and exertional desaturation"
            },
            {
              "id": "1b6yf1t",
              "legacyId": "s3-g3-i4",
              "priority": true,
              "text": "Manage latent and active tuberculosis, interpreting tuberculin skin test cut-points by risk group and interferon-gamma release assays, and describe rifampin, isoniazid, pyrazinamide and ethambutol therapy with the major toxicity of each agent"
            },
            {
              "id": "1bjka1i",
              "legacyId": "s3-g3-i5",
              "priority": false,
              "text": "Analyze pleural fluid using Light's criteria and distinguish uncomplicated parapneumonic effusion, complicated effusion and empyema, as well as chylothorax and hemothorax"
            },
            {
              "id": "j6sb13",
              "legacyId": "s3-g3-i6",
              "priority": false,
              "text": "Evaluate a solitary pulmonary nodule by size, radiographic characteristics and patient risk, and state lung cancer screening eligibility"
            },
            {
              "id": "7jo6yb",
              "legacyId": "s3-g3-i7",
              "priority": false,
              "text": "Distinguish small cell from non-small cell lung cancer and list the associated paraneoplastic syndromes: syndrome of inappropriate antidiuretic hormone secretion, ectopic ACTH, Lambert-Eaton myasthenic syndrome, and PTHrP-mediated hypercalcemia in squamous cell carcinoma"
            },
            {
              "id": "w9sh6e",
              "legacyId": "s3-g3-i8",
              "priority": false,
              "text": "Identify the patterns of interstitial lung disease, including idiopathic pulmonary fibrosis with usual interstitial pneumonia, hypersensitivity pneumonitis, sarcoidosis, connective tissue disease-associated disease and the pneumoconioses, and state the exposure history associated with each"
            },
            {
              "id": "9czr6u",
              "legacyId": "s3-g3-i9",
              "priority": false,
              "text": "Recognize obstructive sleep apnea and obesity hypoventilation syndrome and interpret sleep study indices"
            }
          ]
        },
        {
          "title": "Acid–base and electrolytes",
          "items": [
            {
              "id": "1pqe1as",
              "legacyId": "s3-g4-i1",
              "priority": true,
              "text": "Perform a systematic acid–base analysis: pH, primary disorder, compensation using Winter's formula and the metabolic rules, anion gap, delta-delta gap and osmolar gap, and identify triple disorders"
            },
            {
              "id": "1oqxul2",
              "legacyId": "s3-g4-i2",
              "priority": false,
              "text": "Generate a differential diagnosis for anion gap acidosis (lactate, ketoacids, uremia, toxic alcohols, salicylates) and non-anion gap acidosis, distinguishing the renal tubular acidoses by urine anion gap, urine pH and serum potassium"
            },
            {
              "id": "15tm8f5",
              "legacyId": "s3-g4-i3",
              "priority": true,
              "text": "Evaluate hyponatremia in sequence using serum osmolality, volume status, urine osmolality and urine sodium, distinguishing the syndrome of inappropriate antidiuretic hormone secretion, hypovolemic and hypervolemic causes, psychogenic polydipsia, beer potomania and cerebral salt wasting"
            },
            {
              "id": "sbp00b",
              "legacyId": "s3-g4-i4",
              "priority": false,
              "text": "State safe rates of correction for hyponatremia and hypernatremia and the consequences of overly rapid correction of each"
            },
            {
              "id": "1p5wtjv",
              "legacyId": "s3-g4-i5",
              "priority": false,
              "text": "Manage hyperkalemia in sequence with membrane stabilization, intracellular shift and total body potassium removal, identify the electrocardiographic progression, and recognize pseudohyperkalemia"
            },
            {
              "id": "17bx3dx",
              "legacyId": "s3-g4-i6",
              "priority": false,
              "text": "Evaluate hypokalemia, including transcellular shift and gastrointestinal compared with renal losses, distinguish Bartter, Gitelman and Liddle syndromes, and measure serum magnesium"
            },
            {
              "id": "njjplu",
              "legacyId": "s3-g4-i7",
              "priority": false,
              "text": "Classify hypercalcemia as parathyroid hormone-mediated or non-parathyroid hormone-mediated (malignancy, granulomatous disease, vitamin D excess, immobilization, milk-alkali syndrome) and manage severe hypercalcemia"
            },
            {
              "id": "jpkxa8",
              "legacyId": "s3-g4-i8",
              "priority": false,
              "text": "Evaluate hypocalcemia, hypomagnesemia and phosphate disorders, including refeeding syndrome and tumor lysis syndrome"
            }
          ]
        },
        {
          "title": "Kidney disease",
          "items": [
            {
              "id": "1o9vir5",
              "legacyId": "s3-g5-i1",
              "priority": true,
              "text": "Classify acute kidney injury as prerenal, intrinsic or postrenal using the fractional excretion of sodium and urea, urinalysis and urine microscopy, including muddy brown casts, red cell casts, white cell casts and eosinophils"
            },
            {
              "id": "11pq5ud",
              "legacyId": "s3-g5-i2",
              "priority": false,
              "text": "Recognize contrast-associated nephropathy, hepatorenal syndrome, cardiorenal syndrome, rhabdomyolysis and abdominal compartment syndrome"
            },
            {
              "id": "1whzudz",
              "legacyId": "s3-g5-i3",
              "priority": false,
              "text": "State the emergent indications for dialysis and recognize uremic pericarditis and encephalopathy"
            },
            {
              "id": "19ztfyc",
              "legacyId": "s3-g5-i4",
              "priority": false,
              "text": "Stage chronic kidney disease by estimated glomerular filtration rate and albuminuria and manage anemia, mineral and bone disorder, metabolic acidosis, hyperkalemia and volume overload"
            },
            {
              "id": "m2wbj4",
              "legacyId": "s3-g5-i5",
              "priority": true,
              "text": "State the interventions that slow progression of chronic kidney disease: blood pressure control, renin-angiotensin-aldosterone system blockade, SGLT2 inhibition, glycemic control and avoidance of nephrotoxins"
            },
            {
              "id": "r1qo3q",
              "legacyId": "s3-g5-i6",
              "priority": false,
              "text": "Distinguish nephrotic from nephritic syndrome and list the major glomerular diseases in each with their characteristic associations"
            },
            {
              "id": "1roafh5",
              "legacyId": "s3-g5-i7",
              "priority": false,
              "text": "Evaluate hematuria and proteinuria in the outpatient setting and state the indications for renal biopsy and urologic referral"
            },
            {
              "id": "15ftchp",
              "legacyId": "s3-g5-i8",
              "priority": false,
              "text": "Manage nephrolithiasis by stone composition and state the indications for urgent urologic intervention"
            }
          ]
        },
        {
          "title": "Shock and critical care",
          "items": [
            {
              "id": "1g5weox",
              "legacyId": "s3-g6-i1",
              "priority": true,
              "text": "Distinguish hypovolemic, cardiogenic, distributive and obstructive shock using preload, afterload, cardiac output and mixed venous oxygen saturation"
            },
            {
              "id": "1dyli5",
              "legacyId": "s3-g6-i2",
              "priority": false,
              "text": "Apply the current SIRS and sepsis definitions, and initiate the sepsis bundle, including cultures before antibiotics, broad-spectrum antibiotics within the first hour, fluid resuscitation and lactate measurement, and select vasopressor therapy beginning with norepinephrine"
            },
            {
              "id": "1osmges",
              "legacyId": "s3-g6-i3",
              "priority": false,
              "text": "Define acute respiratory distress syndrome using the Berlin criteria and state the ventilator strategy that reduces mortality: low tidal volume ventilation, plateau pressure limitation and prone positioning in severe disease"
            },
            {
              "id": "1u19ofe",
              "legacyId": "s3-g6-i4",
              "priority": false,
              "text": "Interpret basic ventilator settings and differentiate elevated peak from elevated plateau airway pressures"
            },
            {
              "id": "ronhsj",
              "legacyId": "s3-g6-i5",
              "priority": false,
              "text": "Identify and manage intensive care unit delirium, applying non-pharmacologic prevention as first-line management"
            }
          ]
        }
      ]
    },
    {
      "num": "04",
      "title": "GI, endocrine, heme/onc, ID, rheum, neuro",
      "blurb": "Gastroenterology, endocrinology, hematology and oncology, infectious disease, rheumatology and neurology.",
      "groups": [
        {
          "title": "Gastroenterology and hepatology",
          "items": [
            {
              "id": "1esfv3w",
              "legacyId": "s4-g1-i1",
              "priority": false,
              "text": "Evaluate abdominal pain by location and character and identify the acute abdomen requiring surgical consultation"
            },
            {
              "id": "ne5ui3",
              "legacyId": "s4-g1-i2",
              "priority": true,
              "text": "Manage upper gastrointestinal bleeding: stratify risk, resuscitate, administer proton pump inhibitor therapy, determine the timing of endoscopy, and apply variceal-specific measures including octreotide, ceftriaxone prophylaxis and band ligation"
            },
            {
              "id": "1jtdloj",
              "legacyId": "s4-g1-i3",
              "priority": false,
              "text": "Evaluate lower gastrointestinal bleeding and differentiate diverticular bleeding, angiodysplasia, ischemic colitis, hemorrhoids and malignancy"
            },
            {
              "id": "k4bfo3",
              "legacyId": "s4-g1-i4",
              "priority": false,
              "text": "Distinguish acute from chronic diarrhea, classify chronic diarrhea as osmotic, secretory, inflammatory or malabsorptive, and manage Clostridioides difficile infection by severity and recurrence"
            },
            {
              "id": "maa2dl",
              "legacyId": "s4-g1-i5",
              "priority": false,
              "text": "Diagnose celiac disease, apply the Rome criteria for irritable bowel syndrome, and distinguish Crohn disease from ulcerative colitis by distribution, histology and extraintestinal manifestations"
            },
            {
              "id": "10s5pxq",
              "legacyId": "s4-g1-i6",
              "priority": false,
              "text": "Manage gastroesophageal reflux disease and identify its alarm features, and evaluate dysphagia as oropharyngeal or esophageal and as solid-only or solid-and-liquid, including achalasia, eosinophilic esophagitis and esophageal carcinoma"
            },
            {
              "id": "cp4kzi",
              "legacyId": "s4-g1-i7",
              "priority": false,
              "text": "Diagnose and manage peptic ulcer disease, including Helicobacter pylori testing and eradication therapy and NSAID-associated ulceration"
            },
            {
              "id": "1mj3zts",
              "legacyId": "s4-g1-i8",
              "priority": true,
              "text": "Classify liver test abnormalities as hepatocellular or cholestatic and generate a differential diagnosis for each, and evaluate isolated hyperbilirubinemia, including Gilbert syndrome, hemolysis and Dubin-Johnson syndrome"
            },
            {
              "id": "1j62o1n",
              "legacyId": "s4-g1-i9",
              "priority": false,
              "text": "Order and interpret hepatitis B serologic patterns and state the screening indications and treatment outcomes for hepatitis C"
            },
            {
              "id": "mvquz7",
              "legacyId": "s4-g1-i10",
              "priority": true,
              "text": "Manage the complications of cirrhosis: ascites using the serum-ascites albumin gradient, diuretics and paracentesis; spontaneous bacterial peritonitis using the polymorphonuclear cell threshold and albumin infusion; hepatic encephalopathy; esophageal varices; hepatorenal syndrome; and hepatocellular carcinoma surveillance, applying the MELD and Child-Pugh scores"
            },
            {
              "id": "1ilsf7a",
              "legacyId": "s4-g1-i11",
              "priority": false,
              "text": "Diagnose alcohol-associated hepatitis, metabolic dysfunction-associated steatotic liver disease and steatohepatitis, autoimmune hepatitis, primary biliary cholangitis, primary sclerosing cholangitis, hemochromatosis, Wilson disease and alpha-1 antitrypsin deficiency using their distinguishing tests"
            },
            {
              "id": "ba6kcs",
              "legacyId": "s4-g1-i12",
              "priority": false,
              "text": "Manage acute pancreatitis, including determination of etiology, severity scoring, fluid resuscitation, timing of enteral feeding and identification of complications"
            }
          ]
        },
        {
          "title": "Endocrine",
          "items": [
            {
              "id": "pka48n",
              "legacyId": "s4-g2-i1",
              "priority": true,
              "text": "Diagnose diabetes mellitus and prediabetes, distinguish type 1, type 2, latent autoimmune diabetes in adults and maturity-onset diabetes of the young, and set individualized hemoglobin A1c targets"
            },
            {
              "id": "17qd13n",
              "legacyId": "s4-g2-i2",
              "priority": false,
              "text": "Sequence pharmacotherapy for type 2 diabetes accounting for cardiovascular and renal outcome benefit, hypoglycemia risk and cost"
            },
            {
              "id": "1o5ojll",
              "legacyId": "s4-g2-i3",
              "priority": false,
              "text": "Describe basal-bolus insulin dosing and correction factors and distinguish the Somogyi effect from the dawn phenomenon"
            },
            {
              "id": "ism5u9",
              "legacyId": "s4-g2-i4",
              "priority": true,
              "text": "Manage diabetic ketoacidosis and hyperosmolar hyperglycemic state, including fluid resuscitation, insulin therapy, potassium repletion criteria, closure of the anion gap and transition to subcutaneous insulin, and recognize euglycemic ketoacidosis associated with SGLT2 inhibitors"
            },
            {
              "id": "i016rv",
              "legacyId": "s4-g2-i5",
              "priority": false,
              "text": "Screen for and manage diabetic retinopathy, nephropathy and neuropathy, and perform the diabetic foot examination"
            },
            {
              "id": "ryvfiw",
              "legacyId": "s4-g2-i6",
              "priority": false,
              "text": "Interpret thyroid function tests across their patterns and manage hypothyroidism, hyperthyroidism, subclinical thyroid disease, thyroid storm and myxedema coma, and evaluate a thyroid nodule"
            },
            {
              "id": "1ibjcwy",
              "legacyId": "s4-g2-i7",
              "priority": false,
              "text": "Diagnose primary and secondary adrenal insufficiency using cosyntropin stimulation testing, and manage adrenal crisis and perioperative corticosteroid coverage"
            },
            {
              "id": "ko5nia",
              "legacyId": "s4-g2-i8",
              "priority": false,
              "text": "Recognize Cushing syndrome and describe its diagnostic sequence, and recognize pheochromocytoma and primary aldosteronism"
            },
            {
              "id": "1nkyhzm",
              "legacyId": "s4-g2-i9",
              "priority": false,
              "text": "Evaluate hypercalcemia and hypocalcemia using parathyroid hormone, manage primary hyperparathyroidism, and state the indications for parathyroidectomy"
            },
            {
              "id": "1tj33an",
              "legacyId": "s4-g2-i10",
              "priority": false,
              "text": "Screen for and treat osteoporosis, interpret dual-energy X-ray absorptiometry T-scores and FRAX estimates, and state the indications for bisphosphonate therapy and its major adverse effects"
            },
            {
              "id": "1ugnpsj",
              "legacyId": "s4-g2-i11",
              "priority": false,
              "text": "Evaluate pituitary disorders, including prolactinoma, acromegaly, and central compared with nephrogenic diabetes insipidus using the water deprivation test"
            }
          ]
        },
        {
          "title": "Hematology and oncology",
          "items": [
            {
              "id": "12aeqoz",
              "legacyId": "s4-g3-i1",
              "priority": true,
              "text": "Classify anemia by mean corpuscular volume and reticulocyte index and interpret iron studies to distinguish iron deficiency, anemia of chronic disease and thalassemia trait"
            },
            {
              "id": "1nwsywo",
              "legacyId": "s4-g3-i2",
              "priority": false,
              "text": "Evaluate macrocytic anemia, including vitamin B12 and folate deficiency, methylmalonic acid testing, medications, alcohol use, hypothyroidism and myelodysplastic syndrome"
            },
            {
              "id": "nouj63",
              "legacyId": "s4-g3-i3",
              "priority": false,
              "text": "Evaluate hemolysis using lactate dehydrogenase, haptoglobin, bilirubin and peripheral smear findings, distinguishing warm and cold autoimmune hemolytic anemia, G6PD deficiency, hereditary spherocytosis and microangiopathic causes"
            },
            {
              "id": "12sze5p",
              "legacyId": "s4-g3-i4",
              "priority": true,
              "text": "Distinguish thrombotic thrombocytopenic purpura, hemolytic uremic syndrome and disseminated intravascular coagulation, and initiate urgent plasma exchange for thrombotic thrombocytopenic purpura"
            },
            {
              "id": "1kergyd",
              "legacyId": "s4-g3-i5",
              "priority": false,
              "text": "Evaluate thrombocytopenia, including immune thrombocytopenia, drug-induced thrombocytopenia, heparin-induced thrombocytopenia using the 4T score with argatroban or bivalirudin, hypersplenism and marrow failure"
            },
            {
              "id": "153tofp",
              "legacyId": "s4-g3-i6",
              "priority": false,
              "text": "Interpret coagulation studies, evaluate a prolonged prothrombin or partial thromboplastin time using a mixing study, and recognize von Willebrand disease, hemophilia and antiphospholipid syndrome"
            },
            {
              "id": "1b6jwsc",
              "legacyId": "s4-g3-i7",
              "priority": true,
              "text": "Manage anticoagulation, including selection of indication, agent and duration; reversal with vitamin K, prothrombin complex concentrate, idarucizumab or andexanet alfa; and periprocedural interruption and bridging"
            },
            {
              "id": "1wglog4",
              "legacyId": "s4-g3-i8",
              "priority": false,
              "text": "Evaluate inherited and acquired thrombophilia and state the circumstances in which testing changes management"
            },
            {
              "id": "ofgqhj",
              "legacyId": "s4-g3-i9",
              "priority": false,
              "text": "Manage sickle cell disease, including vaso-occlusive crisis, acute chest syndrome, aplastic crisis, splenic sequestration and hydroxyurea therapy"
            },
            {
              "id": "9175yy",
              "legacyId": "s4-g3-i10",
              "priority": false,
              "text": "Recognize the leukemias and lymphomas by presentation, distinguish Hodgkin from non-Hodgkin lymphoma, and identify multiple myeloma by the CRAB criteria and its distinction from monoclonal gammopathy of undetermined significance"
            },
            {
              "id": "1ib6f8j",
              "legacyId": "s4-g3-i11",
              "priority": true,
              "text": "Recognize the oncologic emergencies: febrile neutropenia, spinal cord compression, superior vena cava syndrome, tumor lysis syndrome, hypercalcemia of malignancy and hyperviscosity syndrome"
            },
            {
              "id": "1i6r91w",
              "legacyId": "s4-g3-i12",
              "priority": false,
              "text": "State transfusion thresholds and recognize transfusion reactions, including febrile nonhemolytic, acute hemolytic, transfusion-related acute lung injury, transfusion-associated circulatory overload, allergic and anaphylactic reactions"
            }
          ]
        },
        {
          "title": "Infectious disease",
          "items": [
            {
              "id": "h56rlp",
              "legacyId": "s4-g4-i1",
              "priority": false,
              "text": "Evaluate fever of unknown origin systematically across infectious, malignant, autoimmune, drug-related and miscellaneous causes"
            },
            {
              "id": "cvy666",
              "legacyId": "s4-g4-i2",
              "priority": false,
              "text": "Manage urinary tract infection and pyelonephritis, and state the indications for treating asymptomatic bacteriuria in pregnancy and before urologic procedures"
            },
            {
              "id": "775uo5",
              "legacyId": "s4-g4-i3",
              "priority": false,
              "text": "Classify skin and soft tissue infections, distinguish cellulitis from abscess, and identify necrotizing fasciitis as a surgical emergency"
            },
            {
              "id": "au8xue",
              "legacyId": "s4-g4-i4",
              "priority": false,
              "text": "Diagnose and manage osteomyelitis and diabetic foot infection"
            },
            {
              "id": "jztcq1",
              "legacyId": "s4-g4-i5",
              "priority": true,
              "text": "Evaluate meningitis and encephalitis, including the indications for imaging before lumbar puncture, cerebrospinal fluid profiles for bacterial, viral, fungal and tuberculous causes, empiric therapy by age and risk factor, and the timing of dexamethasone"
            },
            {
              "id": "1jougt0",
              "legacyId": "s4-g4-i6",
              "priority": false,
              "text": "Manage HIV infection, including screening, acute retroviral syndrome, initiation of antiretroviral therapy, and prophylaxis and treatment of opportunistic infections by CD4 count, and state the indications for pre-exposure and post-exposure prophylaxis"
            },
            {
              "id": "165r2qe",
              "legacyId": "s4-g4-i7",
              "priority": false,
              "text": "Recognize immune reconstitution inflammatory syndrome"
            },
            {
              "id": "17r5lvo",
              "legacyId": "s4-g4-i8",
              "priority": false,
              "text": "Manage infective endocarditis, including organism-specific implications such as the association of Streptococcus gallolyticus with colonic neoplasia"
            },
            {
              "id": "1yuqx7u",
              "legacyId": "s4-g4-i9",
              "priority": false,
              "text": "Evaluate diarrheal illness and travel-associated infection, including malaria, dengue and typhoid fever, and state when each should be considered"
            },
            {
              "id": "5l0zjy",
              "legacyId": "s4-g4-i10",
              "priority": false,
              "text": "Apply antimicrobial stewardship principles, including spectrum selection, de-escalation, duration of therapy and penicillin allergy delabeling"
            },
            {
              "id": "ftqt7m",
              "legacyId": "s4-g4-i11",
              "priority": false,
              "text": "State the adult immunization schedule, including pneumococcal, herpes zoster, influenza, COVID-19, tetanus-diphtheria-pertussis and human papillomavirus vaccination by age and risk group"
            }
          ]
        },
        {
          "title": "Rheumatology and musculoskeletal",
          "items": [
            {
              "id": "1az5hxt",
              "legacyId": "s4-g5-i1",
              "priority": true,
              "text": "Evaluate monoarticular arthritis with septic arthritis retained in the differential diagnosis, and interpret synovial fluid cell count, crystal analysis and Gram stain"
            },
            {
              "id": "1c6fa8",
              "legacyId": "s4-g5-i2",
              "priority": false,
              "text": "Manage gout and calcium pyrophosphate deposition disease, including acute treatment options with their contraindications and the indications and targets for urate-lowering therapy"
            },
            {
              "id": "1cvjqbr",
              "legacyId": "s4-g5-i3",
              "priority": false,
              "text": "Distinguish inflammatory from mechanical joint pain by history"
            },
            {
              "id": "16t24db",
              "legacyId": "s4-g5-i4",
              "priority": false,
              "text": "Recognize rheumatoid arthritis and describe disease-modifying antirheumatic drug therapy, including tuberculosis and hepatitis screening before initiation"
            },
            {
              "id": "jyabim",
              "legacyId": "s4-g5-i5",
              "priority": false,
              "text": "Recognize systemic lupus erythematosus and interpret the autoantibody panel, including the sensitivity of antinuclear antibody and the specificity of anti-double-stranded DNA and anti-Smith antibodies, and recognize lupus nephritis and drug-induced lupus"
            },
            {
              "id": "19pzg6p",
              "legacyId": "s4-g5-i6",
              "priority": false,
              "text": "Recognize the spondyloarthropathies, systemic sclerosis and scleroderma renal crisis, Sjögren syndrome and the inflammatory myopathies"
            },
            {
              "id": "1rfpjkx",
              "legacyId": "s4-g5-i7",
              "priority": false,
              "text": "Classify the vasculitides by vessel size, including giant cell arteritis and the indication for corticosteroid therapy before temporal artery biopsy, polymyalgia rheumatica, ANCA-associated vasculitis and IgA vasculitis"
            },
            {
              "id": "1ckema8",
              "legacyId": "s4-g5-i8",
              "priority": false,
              "text": "Evaluate low back pain, identify red flag features, and state the indications for imaging in acute back pain"
            },
            {
              "id": "ox28od",
              "legacyId": "s4-g5-i9",
              "priority": false,
              "text": "Manage osteoarthritis and fibromyalgia"
            }
          ]
        },
        {
          "title": "Neurology",
          "items": [
            {
              "id": "1d7idp4",
              "legacyId": "s4-g6-i1",
              "priority": true,
              "text": "Localize a neurologic lesion from the examination to the cortex, subcortical structures, brainstem, spinal cord, nerve root, plexus, peripheral nerve, neuromuscular junction or muscle"
            },
            {
              "id": "13327zo",
              "legacyId": "s4-g6-i2",
              "priority": false,
              "text": "Manage acute ischemic stroke, including thrombolysis and thrombectomy time windows, blood pressure parameters and contraindications, and evaluate transient ischemic attack"
            },
            {
              "id": "1v5de9i",
              "legacyId": "s4-g6-i3",
              "priority": false,
              "text": "Distinguish stroke subtypes and select secondary prevention, including antiplatelet compared with anticoagulant therapy, statin therapy and carotid intervention"
            },
            {
              "id": "mhjd0v",
              "legacyId": "s4-g6-i4",
              "priority": false,
              "text": "Evaluate altered mental status and distinguish delirium, dementia and depression"
            },
            {
              "id": "pf1c3u",
              "legacyId": "s4-g6-i5",
              "priority": false,
              "text": "Classify headache, identify red flag features, and distinguish migraine, tension-type and cluster headache from secondary causes, including subarachnoid hemorrhage, giant cell arteritis, idiopathic intracranial hypertension and cerebral venous sinus thrombosis"
            },
            {
              "id": "2216ab",
              "legacyId": "s4-g6-i6",
              "priority": false,
              "text": "Evaluate syncope across vasovagal, orthostatic, cardiac and neurologic causes and identify high-risk features"
            },
            {
              "id": "htazvg",
              "legacyId": "s4-g6-i7",
              "priority": false,
              "text": "Evaluate seizure and manage status epilepticus"
            },
            {
              "id": "3b0pa7",
              "legacyId": "s4-g6-i8",
              "priority": false,
              "text": "Recognize the patterns of peripheral neuropathy, Guillain-Barré syndrome, myasthenia gravis and Parkinson disease"
            }
          ]
        }
      ]
    },
    {
      "num": "05",
      "title": "Ambulatory and preventive medicine",
      "blurb": "Screening, risk factor counseling and common outpatient presentations.",
      "groups": [
        {
          "title": "Screening",
          "items": [
            {
              "id": "nqdvyx",
              "legacyId": "s5-g1-i1",
              "priority": true,
              "text": "State the recommended age, interval and modality for colorectal, breast, cervical, lung and prostate cancer screening, and for abdominal aortic aneurysm, osteoporosis, hepatitis C, HIV and diabetes screening"
            },
            {
              "id": "goo2g1",
              "legacyId": "s5-g1-i2",
              "priority": false,
              "text": "Modify screening recommendations for elevated-risk groups and state when to discontinue screening on the basis of life expectancy"
            },
            {
              "id": "18l2bl",
              "legacyId": "s5-g1-i3",
              "priority": false,
              "text": "Define lead-time bias, length-time bias and overdiagnosis and describe their effect on the interpretation of screening trials"
            }
          ]
        },
        {
          "title": "Risk factors and counseling",
          "items": [
            {
              "id": "1s2furw",
              "legacyId": "s5-g2-i1",
              "priority": false,
              "text": "Provide smoking cessation counseling using the 5 A's and compare nicotine replacement therapy, varenicline and bupropion"
            },
            {
              "id": "127memt",
              "legacyId": "s5-g2-i2",
              "priority": false,
              "text": "Screen for unhealthy alcohol use with the AUDIT-C and manage withdrawal using the CIWA protocol, benzodiazepines, and thiamine administered before glucose"
            },
            {
              "id": "2j3pnq",
              "legacyId": "s5-g2-i3",
              "priority": false,
              "text": "Screen for depression using the PHQ-2 and PHQ-9 and for anxiety using the GAD-7, initiate first-line treatment, and state the indications for escalation or referral"
            },
            {
              "id": "hzbywp",
              "legacyId": "s5-g2-i4",
              "priority": false,
              "text": "Screen for intimate partner violence and elder abuse"
            },
            {
              "id": "1nctyxr",
              "legacyId": "s5-g2-i5",
              "priority": false,
              "text": "Counsel on obesity management, including lifestyle modification, pharmacotherapy and the indications for bariatric surgery"
            },
            {
              "id": "1x123pk",
              "legacyId": "s5-g2-i6",
              "priority": false,
              "text": "Provide contraceptive and preconception counseling in the context of medical comorbidity and teratogenic medications"
            }
          ]
        },
        {
          "title": "Common clinic presentations",
          "items": [
            {
              "id": "qf6dt4",
              "legacyId": "s5-g3-i1",
              "priority": false,
              "text": "Perform a preoperative medical evaluation, including assessment of functional capacity, cardiac risk stratification, and perioperative management of anticoagulants, antiplatelet agents, insulin and corticosteroids"
            },
            {
              "id": "nkx753",
              "legacyId": "s5-g3-i2",
              "priority": false,
              "text": "Evaluate fatigue, unintentional weight loss, dizziness, edema and insomnia as undifferentiated complaints"
            },
            {
              "id": "yf4bdu",
              "legacyId": "s5-g3-i3",
              "priority": false,
              "text": "Evaluate incidental findings, including thyroid nodule, adrenal incidentaloma, pulmonary nodule, elevated ferritin and mild transaminase elevation"
            },
            {
              "id": "1lcrihn",
              "legacyId": "s5-g3-i4",
              "priority": false,
              "text": "Manage chronic pain and prescribe opioids safely, including risk assessment and naloxone co-prescription"
            },
            {
              "id": "94sj3a",
              "legacyId": "s5-g3-i5",
              "priority": false,
              "text": "Perform a geriatric assessment addressing falls, polypharmacy and deprescribing using the Beers criteria, cognition, continence, frailty and functional status"
            }
          ]
        }
      ]
    },
    {
      "num": "06",
      "title": "Data and procedures",
      "blurb": "Diagnostic studies to interpret independently and procedures to observe or assist.",
      "groups": [
        {
          "title": "Interpret independently",
          "items": [
            {
              "id": "1sdu5tx",
              "legacyId": "s6-g1-i1",
              "priority": true,
              "text": "Electrocardiogram: systematic interpretation and the diagnostic patterns listed in the cardiovascular section"
            },
            {
              "id": "10o8gji",
              "legacyId": "s6-g1-i2",
              "priority": true,
              "text": "Chest radiograph: systematic interpretation identifying consolidation, effusion, pneumothorax, pulmonary edema, cardiomegaly, free intraperitoneal air, and line and tube position"
            },
            {
              "id": "18bsqug",
              "legacyId": "s6-g1-i3",
              "priority": false,
              "text": "Chest and abdominal computed tomography: orientation and identification of major structures"
            },
            {
              "id": "188ke17",
              "legacyId": "s6-g1-i4",
              "priority": true,
              "text": "Complete blood count with differential and peripheral blood smear findings"
            },
            {
              "id": "1qorl06",
              "legacyId": "s6-g1-i5",
              "priority": true,
              "text": "Basic and comprehensive metabolic panels, including acid–base and electrolyte interpretation"
            },
            {
              "id": "ikno9a",
              "legacyId": "s6-g1-i6",
              "priority": false,
              "text": "Urinalysis with microscopy"
            },
            {
              "id": "1uf8pp2",
              "legacyId": "s6-g1-i7",
              "priority": false,
              "text": "Arterial blood gas"
            },
            {
              "id": "1jsp3v1",
              "legacyId": "s6-g1-i8",
              "priority": false,
              "text": "Pleural, ascitic, synovial and cerebrospinal fluid analysis"
            },
            {
              "id": "3huxav",
              "legacyId": "s6-g1-i9",
              "priority": false,
              "text": "Pulmonary function tests"
            },
            {
              "id": "154qwhn",
              "legacyId": "s6-g1-i10",
              "priority": false,
              "text": "Echocardiogram report: ejection fraction, wall motion, valve function, chamber size, diastolic function and pulmonary pressures"
            }
          ]
        },
        {
          "title": "Observe or assist, stating for each the indications, contraindications and three most common complications",
          "items": [
            {
              "id": "owegsr",
              "legacyId": "s6-g2-i1",
              "priority": false,
              "text": "Peripheral intravenous catheter placement, venipuncture and arterial blood gas sampling"
            },
            {
              "id": "142d532",
              "legacyId": "s6-g2-i2",
              "priority": false,
              "text": "Nasogastric tube placement"
            },
            {
              "id": "12ao7k",
              "legacyId": "s6-g2-i3",
              "priority": false,
              "text": "Lumbar puncture"
            },
            {
              "id": "1j8c2qh",
              "legacyId": "s6-g2-i4",
              "priority": false,
              "text": "Paracentesis"
            },
            {
              "id": "umyzzn",
              "legacyId": "s6-g2-i5",
              "priority": false,
              "text": "Thoracentesis"
            },
            {
              "id": "1li797p",
              "legacyId": "s6-g2-i6",
              "priority": false,
              "text": "Arthrocentesis"
            },
            {
              "id": "1tlro28",
              "legacyId": "s6-g2-i7",
              "priority": false,
              "text": "Central venous and arterial catheter placement"
            }
          ]
        }
      ]
    },
    {
      "num": "07",
      "title": "Decision-making",
      "blurb": "Diagnostic sequencing, adverse effects and quantitative reasoning that recur across the preceding sections.",
      "groups": [
        {
          "title": "Diagnostic and management principles",
          "items": [
            {
              "id": "iy9hfa",
              "legacyId": "s7-g1-i1",
              "priority": false,
              "text": "Identify the next appropriate step in evaluation or management, which may differ from establishing the final diagnosis"
            },
            {
              "id": "fo9e4j",
              "legacyId": "s7-g1-i2",
              "priority": false,
              "text": "Apply the sequence of stabilization, diagnosis and treatment, and identify the conditions in which empiric treatment precedes diagnostic confirmation, including septic shock, bacterial meningitis and giant cell arteritis"
            },
            {
              "id": "1ieij9n",
              "legacyId": "s7-g1-i3",
              "priority": false,
              "text": "Determine whether diagnostic delay risks irreversible harm when choosing between confirmatory testing and empiric therapy"
            },
            {
              "id": "n4id7u",
              "legacyId": "s7-g1-i4",
              "priority": false,
              "text": "State the indications for head computed tomography before lumbar puncture: focal neurologic deficit, papilledema, altered mental status, immunocompromise, new-onset seizure or age over 60"
            },
            {
              "id": "14kcef",
              "legacyId": "s7-g1-i5",
              "priority": false,
              "text": "State the major adverse effects of commonly prescribed drugs: ACE inhibitor cough, angioedema and hyperkalemia; amiodarone thyroid, pulmonary, hepatic and ocular toxicity; metformin-associated lactic acidosis; statin myopathy; proton pump inhibitors with Clostridioides difficile infection and hypomagnesemia; and fluoroquinolone tendinopathy and QT prolongation"
            },
            {
              "id": "1ibgxcu",
              "legacyId": "s7-g1-i6",
              "priority": false,
              "text": "Distinguish an expected rise in serum creatinine after initiation of an ACE inhibitor from one requiring further evaluation"
            },
            {
              "id": "z9nb3u",
              "legacyId": "s7-g1-i7",
              "priority": false,
              "text": "State the screening interval and stopping age for each recommended screening test, not only its indication"
            },
            {
              "id": "7mdryz",
              "legacyId": "s7-g1-i8",
              "priority": false,
              "text": "Apply sensitivity and specificity, positive and negative predictive value with their dependence on prevalence, number needed to treat, and relative compared with absolute risk reduction, and identify common study designs"
            },
            {
              "id": "1rizyz1",
              "legacyId": "s7-g1-i9",
              "priority": false,
              "text": "Elicit the patient's perspective and values before proposing a course of action when resolving an ethical conflict"
            },
            {
              "id": "14n0as6",
              "legacyId": "s7-g1-i10",
              "priority": false,
              "text": "State the vaccination and antimicrobial prophylaxis requirements of asplenic and immunocompromised patients"
            },
            {
              "id": "xf0um0",
              "legacyId": "s7-g1-i11",
              "priority": false,
              "text": "Select the least invasive test or intervention that answers the clinical question and identify when observation is appropriate"
            }
          ]
        }
      ]
    }
  ]
};
