import type { ObjectiveSection } from "./objectives";

export const psychiatryCatalog: { name: string; short: string; sections: ObjectiveSection[] } = {
  "name": "Psychiatry",
  "short": "PSYCH",
  "sections": [
    {
      "num": "01",
      "title": "Clinical skills",
      "blurb": "The psychiatric interview and history, the mental status examination, biopsychosocial formulation, risk assessment, and documentation.",
      "groups": [
        {
          "title": "Psychiatric interview and history",
          "items": [
            {
              "id": "1igcyrn",
              "legacyId": "s1-g1-i1",
              "priority": true,
              "text": "Obtain a complete psychiatric history, including chief complaint, history of present illness with onset and course, past psychiatric history, medical history, medications, substance use, family history, developmental and social history, and review of systems, and organize it into a problem list"
            },
            {
              "id": "1kpi8ok",
              "legacyId": "s1-g1-i2",
              "priority": false,
              "text": "Conduct a psychiatric interview that establishes rapport and a therapeutic alliance, using open-ended and focused questions and adapting language to the patient's developmental level, culture, and cognitive capacity"
            },
            {
              "id": "ql7ir7",
              "legacyId": "s1-g1-i3",
              "priority": false,
              "text": "Elicit collateral information from family, caregivers, and prior records when the patient's history is incomplete or unreliable, and state how collateral changes the assessment"
            },
            {
              "id": "1sjdb3w",
              "legacyId": "s1-g1-i4",
              "priority": false,
              "text": "Assess the patient's premorbid functioning, personality, coping style, and supports, and describe how these shape prognosis and the treatment plan"
            },
            {
              "id": "167autd",
              "legacyId": "s1-g1-i5",
              "priority": false,
              "text": "Distinguish a screening interview from a comprehensive diagnostic interview and state when each is appropriate"
            },
            {
              "id": "mu4r5t",
              "legacyId": "s1-g1-i6",
              "priority": false,
              "text": "Obtain a substance use history including age of onset, quantity and frequency, route, withdrawal symptoms, prior treatment attempts, and consequences"
            }
          ]
        },
        {
          "title": "Mental status examination",
          "items": [
            {
              "id": "7ionh1",
              "legacyId": "s1-g2-i1",
              "priority": true,
              "text": "Perform and document a complete mental status examination, including appearance, behavior, speech, mood, affect, thought process, thought content, perception, cognition, insight, and judgment"
            },
            {
              "id": "1givhbx",
              "legacyId": "s1-g2-i2",
              "priority": false,
              "text": "Distinguish mood from affect and describe affect by range, reactivity, stability, and appropriateness"
            },
            {
              "id": "7sek50",
              "legacyId": "s1-g2-i3",
              "priority": false,
              "text": "Distinguish thought process abnormalities (circumstantiality, tangentiality, flight of ideas, loose associations, perseveration, thought blocking) and state the disorders in which each appears"
            },
            {
              "id": "eu47i6",
              "legacyId": "s1-g2-i4",
              "priority": false,
              "text": "Distinguish thought content abnormalities, including delusions by type (persecutory, grandiose, referential, somatic, nihilistic), obsessions, and suicidal and homicidal ideation"
            },
            {
              "id": "qo8drp",
              "legacyId": "s1-g2-i5",
              "priority": false,
              "text": "Distinguish hallucinations by sensory modality and state the diagnostic significance of auditory hallucinations in psychosis, visual hallucinations in delirium, and hypnagogic hallucinations in narcolepsy"
            },
            {
              "id": "140ux4v",
              "legacyId": "s1-g2-i6",
              "priority": false,
              "text": "Assess cognition at the bedside, including orientation, attention, memory, language, visuospatial function, and executive function, and distinguish a screening examination from formal neuropsychological testing"
            },
            {
              "id": "1cssxym",
              "legacyId": "s1-g2-i7",
              "priority": false,
              "text": "Apply and interpret brief cognitive screening instruments (Mini-Mental State Examination, Montreal Cognitive Assessment) and state their limitations in detecting mild impairment"
            },
            {
              "id": "nw3w1b",
              "legacyId": "s1-g2-i8",
              "priority": false,
              "text": "Assess insight and judgment and state how impaired insight changes the management plan"
            }
          ]
        },
        {
          "title": "Formulation, risk assessment and documentation",
          "items": [
            {
              "id": "zr7slc",
              "legacyId": "s1-g3-i1",
              "priority": true,
              "text": "Formulate a case using the biopsychosocial model, integrating predisposing, precipitating, perpetuating, and protective factors into a coherent explanation of the presentation"
            },
            {
              "id": "1fzhsmy",
              "legacyId": "s1-g3-i2",
              "priority": false,
              "text": "Construct a differential diagnosis for a psychiatric presentation, including primary psychiatric disorders, substance-induced disorders, and general medical conditions that mimic psychiatric illness"
            },
            {
              "id": "1utzs40",
              "legacyId": "s1-g3-i3",
              "priority": true,
              "text": "Assess suicide risk, including ideation, plan, intent, access to means, prior attempts, protective factors, and warning signs, and stratify risk to guide the level of care"
            },
            {
              "id": "5u4zfj",
              "legacyId": "s1-g3-i4",
              "priority": false,
              "text": "Assess risk of violence and homicide, including ideation, plan, intent, access to weapons, history of violence, and command hallucinations, and state the interventions for each level of risk"
            },
            {
              "id": "1y6psta",
              "legacyId": "s1-g3-i5",
              "priority": false,
              "text": "Assess decision-making capacity, including understanding, appreciation, reasoning, and expression of a choice, and distinguish capacity from competence"
            },
            {
              "id": "6ro5yb",
              "legacyId": "s1-g3-i6",
              "priority": false,
              "text": "Present a psychiatric patient concisely, including the history, mental status examination, formulation, differential diagnosis, and plan, in oral and written form"
            },
            {
              "id": "151qrja",
              "legacyId": "s1-g3-i7",
              "priority": false,
              "text": "Write a psychiatric admission note, progress note, and discharge plan, including risk assessment, level of care, and safety planning"
            },
            {
              "id": "19alh4h",
              "legacyId": "s1-g3-i8",
              "priority": false,
              "text": "Counsel a patient and family on a new psychiatric diagnosis, addressing stigma, prognosis, and treatment options, and confirm understanding using teach-back"
            }
          ]
        }
      ]
    },
    {
      "num": "02",
      "title": "Mood disorders",
      "blurb": "Depressive and bipolar disorders: diagnosis by DSM-5-TR criteria, rating scales, pharmacotherapy, psychotherapy, and electroconvulsive therapy.",
      "groups": [
        {
          "title": "Depressive disorders",
          "items": [
            {
              "id": "xqojpm",
              "legacyId": "s2-g1-i1",
              "priority": true,
              "text": "Diagnose major depressive disorder using DSM-5-TR criteria, including the required number and duration of symptoms, and distinguish it from normal bereavement and adjustment disorder"
            },
            {
              "id": "1n91dt7",
              "legacyId": "s2-g1-i2",
              "priority": false,
              "text": "Distinguish major depressive disorder with melancholic, atypical, psychotic, catatonic, and seasonal features by presentation and treatment implications"
            },
            {
              "id": "6f6ba0",
              "legacyId": "s2-g1-i3",
              "priority": false,
              "text": "Diagnose persistent depressive disorder and distinguish it from major depressive disorder and from personality traits"
            },
            {
              "id": "676ir8",
              "legacyId": "s2-g1-i4",
              "priority": false,
              "text": "Recognize postpartum depression and postpartum psychosis, state their time course, and identify which requires emergency intervention"
            },
            {
              "id": "1aiica9",
              "legacyId": "s2-g1-i5",
              "priority": false,
              "text": "Apply and interpret depression rating scales (Patient Health Questionnaire-9, Hamilton Depression Rating Scale) and state how scores guide treatment decisions"
            },
            {
              "id": "kxrjen",
              "legacyId": "s2-g1-i6",
              "priority": false,
              "text": "Evaluate a patient with depression for suicidality, psychosis, substance use, and medical mimics including hypothyroidism, anemia, and medication effects"
            },
            {
              "id": "1wkf1rk",
              "legacyId": "s2-g1-i7",
              "priority": true,
              "text": "Manage major depressive disorder, selecting first-line pharmacotherapy, psychotherapy, or both by severity, and state the criteria for switching, augmenting, and referring for electroconvulsive therapy"
            },
            {
              "id": "1bf7gbd",
              "legacyId": "s2-g1-i8",
              "priority": false,
              "text": "State the indications, contraindications, and adverse effects of electroconvulsive therapy and distinguish it from transcranial magnetic stimulation"
            },
            {
              "id": "1f3b7wo",
              "legacyId": "s2-g1-i9",
              "priority": false,
              "text": "Recognize treatment-resistant depression and state the augmentation strategies and referral indications"
            }
          ]
        },
        {
          "title": "Bipolar and related disorders",
          "items": [
            {
              "id": "1v8x7v3",
              "legacyId": "s2-g2-i1",
              "priority": true,
              "text": "Diagnose bipolar I disorder, bipolar II disorder, and cyclothymic disorder using DSM-5-TR criteria, distinguishing manic, hypomanic, and major depressive episodes by duration and severity"
            },
            {
              "id": "3n6szy",
              "legacyId": "s2-g2-i2",
              "priority": false,
              "text": "Distinguish a manic episode from a hypomanic episode and from substance-induced mood symptoms and hyperthyroidism"
            },
            {
              "id": "1lyxwzu",
              "legacyId": "s2-g2-i3",
              "priority": false,
              "text": "Recognize mixed features in a mood episode and state how they change prognosis and treatment"
            },
            {
              "id": "hotylr",
              "legacyId": "s2-g2-i4",
              "priority": true,
              "text": "Manage acute mania, including the roles of lithium, valproate, and atypical antipsychotics, and state the indications for hospitalization and for involuntary treatment"
            },
            {
              "id": "kjl9ng",
              "legacyId": "s2-g2-i5",
              "priority": false,
              "text": "Manage bipolar depression, distinguishing treatments that are effective from those that risk switching the patient into mania"
            },
            {
              "id": "jleyo",
              "legacyId": "s2-g2-i6",
              "priority": false,
              "text": "Counsel a patient with bipolar disorder on maintenance therapy, adherence, and early warning signs of relapse"
            },
            {
              "id": "7b4c5r",
              "legacyId": "s2-g2-i7",
              "priority": false,
              "text": "State the principles of mood stabilizer monitoring, including lithium levels, renal and thyroid function, and valproate levels and teratogenicity"
            },
            {
              "id": "s297hj",
              "legacyId": "s2-g2-i8",
              "priority": false,
              "text": "Distinguish bipolar disorder from borderline personality disorder, attention-deficit/hyperactivity disorder, and schizophrenia by course, mood pattern, and psychotic features"
            }
          ]
        }
      ]
    },
    {
      "num": "03",
      "title": "Psychotic disorders",
      "blurb": "Schizophrenia and the schizophrenia spectrum: diagnosis by duration and mood relationship, first-episode workup, antipsychotic therapy, and adverse effects.",
      "groups": [
        {
          "title": "Schizophrenia spectrum",
          "items": [
            {
              "id": "9dxhi0",
              "legacyId": "s3-g1-i1",
              "priority": true,
              "text": "Diagnose schizophrenia using DSM-5-TR criteria, including the required duration, and distinguish positive symptoms (hallucinations, delusions, disorganized speech and behavior) from negative symptoms (flat affect, alogia, avolition, anhedonia, asociality)"
            },
            {
              "id": "1mght2v",
              "legacyId": "s3-g1-i2",
              "priority": false,
              "text": "Distinguish schizophrenia from schizophreniform disorder, brief psychotic disorder, schizoaffective disorder, and delusional disorder by duration and the relationship between psychosis and mood episodes"
            },
            {
              "id": "1vilwgw",
              "legacyId": "s3-g1-i3",
              "priority": false,
              "text": "Describe the phases of schizophrenia (prodromal, active, residual) and state the prognostic factors"
            },
            {
              "id": "asoqqn",
              "legacyId": "s3-g1-i4",
              "priority": false,
              "text": "Evaluate a first episode of psychosis, including the medical workup to exclude substance-induced psychosis, thyroid disease, and neurologic causes"
            },
            {
              "id": "nu0otw",
              "legacyId": "s3-g1-i5",
              "priority": false,
              "text": "Recognize catatonia, including its motor, behavioral, and vital sign features, and state the first-line treatment and the risks of untreated catatonia"
            },
            {
              "id": "1nio7no",
              "legacyId": "s3-g1-i6",
              "priority": true,
              "text": "Manage schizophrenia with antipsychotic therapy, distinguishing first-generation from second-generation agents by efficacy, extrapyramidal effects, and metabolic effects"
            },
            {
              "id": "j0f5sh",
              "legacyId": "s3-g1-i7",
              "priority": false,
              "text": "Recognize and manage extrapyramidal side effects of antipsychotics, including acute dystonia, akathisia, parkinsonism, and tardive dyskinesia, and state the treatment of each"
            },
            {
              "id": "18qsr9x",
              "legacyId": "s3-g1-i8",
              "priority": false,
              "text": "Recognize neuroleptic malignant syndrome by its features (fever, rigidity, autonomic instability, elevated creatine kinase) and state the immediate management"
            },
            {
              "id": "inxnt8",
              "legacyId": "s3-g1-i9",
              "priority": false,
              "text": "State the indications for clozapine, its monitoring requirements for agranulocytosis, and its adverse effects including seizures, myocarditis, and metabolic syndrome"
            },
            {
              "id": "3jr8kv",
              "legacyId": "s3-g1-i10",
              "priority": false,
              "text": "Counsel a patient on antipsychotic adherence, including long-acting injectable formulations, and state the strategies for treatment nonadherence"
            },
            {
              "id": "9eslex",
              "legacyId": "s3-g1-i11",
              "priority": false,
              "text": "Distinguish delusional disorder from schizophrenia and from mood disorders with psychotic features"
            },
            {
              "id": "1m0hsri",
              "legacyId": "s3-g1-i12",
              "priority": false,
              "text": "Recognize shared psychotic disorder and brief psychotic disorder and state their course and management"
            }
          ]
        }
      ]
    },
    {
      "num": "04",
      "title": "Anxiety, obsessive-compulsive and trauma-related disorders",
      "blurb": "Anxiety disorders, obsessive-compulsive and related disorders, and trauma- and stressor-related disorders: criteria, medical mimics, and first-line treatments.",
      "groups": [
        {
          "title": "Anxiety disorders",
          "items": [
            {
              "id": "1xi0371",
              "legacyId": "s4-g1-i1",
              "priority": true,
              "text": "Diagnose generalized anxiety disorder, panic disorder, social anxiety disorder, and specific phobia using DSM-5-TR criteria, and distinguish each by its core fear and avoidance pattern"
            },
            {
              "id": "1036doi",
              "legacyId": "s4-g1-i2",
              "priority": false,
              "text": "Distinguish panic attacks from panic disorder and from medical mimics including hyperthyroidism, pheochromocytoma, and cardiac arrhythmia"
            },
            {
              "id": "1334i9t",
              "legacyId": "s4-g1-i3",
              "priority": false,
              "text": "Evaluate anxiety in a patient, distinguishing primary anxiety disorders from anxiety secondary to medical illness, substances, and medications"
            },
            {
              "id": "5xd376",
              "legacyId": "s4-g1-i4",
              "priority": true,
              "text": "Manage anxiety disorders with first-line pharmacotherapy and cognitive behavioral therapy, and state the role and risks of benzodiazepines"
            },
            {
              "id": "16vmo5x",
              "legacyId": "s4-g1-i5",
              "priority": false,
              "text": "Recognize the presentation and management of agoraphobia and its overlap with panic disorder"
            }
          ]
        },
        {
          "title": "Obsessive-compulsive and trauma-related disorders",
          "items": [
            {
              "id": "1muiuxh",
              "legacyId": "s4-g2-i1",
              "priority": true,
              "text": "Diagnose obsessive-compulsive disorder using DSM-5-TR criteria, distinguishing obsessions from compulsions, and distinguish it from obsessive-compulsive personality disorder"
            },
            {
              "id": "1yir59v",
              "legacyId": "s4-g2-i2",
              "priority": false,
              "text": "Manage obsessive-compulsive disorder with selective serotonin reuptake inhibitors and exposure and response prevention, and state when augmentation is indicated"
            },
            {
              "id": "1uxgyu3",
              "legacyId": "s4-g2-i3",
              "priority": false,
              "text": "Recognize body dysmorphic disorder, hoarding disorder, and trichotillomania, and distinguish each from obsessive-compulsive disorder"
            },
            {
              "id": "wputbg",
              "legacyId": "s4-g2-i4",
              "priority": true,
              "text": "Diagnose posttraumatic stress disorder using DSM-5-TR criteria, including the four symptom clusters, and distinguish it from acute stress disorder and adjustment disorder"
            },
            {
              "id": "xk3uyz",
              "legacyId": "s4-g2-i5",
              "priority": false,
              "text": "Manage posttraumatic stress disorder with trauma-focused psychotherapy and pharmacotherapy, and state the role of prazosin for nightmares"
            },
            {
              "id": "1jlazzr",
              "legacyId": "s4-g2-i6",
              "priority": false,
              "text": "Recognize acute stress disorder and adjustment disorder and state their time course and management"
            },
            {
              "id": "66905v",
              "legacyId": "s4-g2-i7",
              "priority": false,
              "text": "Evaluate a patient with trauma exposure for dissociation, substance use, and suicidality"
            }
          ]
        }
      ]
    },
    {
      "num": "05",
      "title": "Substance use disorders",
      "blurb": "Alcohol and other substance use disorders: intoxication and withdrawal syndromes, screening, motivational interviewing, and medication-assisted treatment.",
      "groups": [
        {
          "title": "Alcohol use disorder",
          "items": [
            {
              "id": "1eyy721",
              "legacyId": "s5-g1-i1",
              "priority": true,
              "text": "Diagnose alcohol use disorder using DSM-5-TR criteria and grade its severity"
            },
            {
              "id": "1ilkha9",
              "legacyId": "s5-g1-i2",
              "priority": false,
              "text": "Recognize alcohol intoxication, including its features and the indications for medical evaluation"
            },
            {
              "id": "1huqjtm",
              "legacyId": "s5-g1-i3",
              "priority": true,
              "text": "Recognize alcohol withdrawal, including its timeline, and manage it with benzodiazepines using a symptom-triggered protocol, stating the indications for intensive care"
            },
            {
              "id": "ygdb0j",
              "legacyId": "s5-g1-i4",
              "priority": false,
              "text": "Recognize delirium tremens and alcohol withdrawal seizures and state their management"
            },
            {
              "id": "bd5z3b",
              "legacyId": "s5-g1-i5",
              "priority": false,
              "text": "Recognize Wernicke encephalopathy and Korsakoff syndrome, state their association with thiamine deficiency, and state the treatment"
            },
            {
              "id": "1eshals",
              "legacyId": "s5-g1-i6",
              "priority": false,
              "text": "Manage alcohol use disorder with pharmacotherapy, including naltrexone, acamprosate, and disulfiram, and state their mechanisms and contraindications"
            },
            {
              "id": "mkl9ju",
              "legacyId": "s5-g1-i7",
              "priority": false,
              "text": "Counsel a patient on alcohol use using motivational interviewing and state the principles of brief intervention and referral"
            }
          ]
        },
        {
          "title": "Other substances",
          "items": [
            {
              "id": "rszzvz",
              "legacyId": "s5-g2-i1",
              "priority": true,
              "text": "Distinguish the intoxication and withdrawal syndromes of opioids, stimulants, cannabis, benzodiazepines, and nicotine by presentation, vital signs, and time course"
            },
            {
              "id": "hm82yt",
              "legacyId": "s5-g2-i2",
              "priority": false,
              "text": "Recognize opioid withdrawal and manage it, distinguishing symptomatic treatment from medication-assisted treatment with buprenorphine and methadone"
            },
            {
              "id": "1ok9v86",
              "legacyId": "s5-g2-i3",
              "priority": false,
              "text": "Recognize opioid intoxication and overdose and state the role of naloxone, including its duration of action relative to opioids"
            },
            {
              "id": "1cr1kek",
              "legacyId": "s5-g2-i4",
              "priority": false,
              "text": "Recognize stimulant intoxication and withdrawal, including cocaine and methamphetamine, and state the management of agitation, hyperthermia, and cardiac complications"
            },
            {
              "id": "tn32p0",
              "legacyId": "s5-g2-i5",
              "priority": false,
              "text": "Recognize benzodiazepine withdrawal and state why it requires a gradual taper and medical supervision"
            },
            {
              "id": "cbmru9",
              "legacyId": "s5-g2-i6",
              "priority": false,
              "text": "Recognize cannabis intoxication and cannabis use disorder, including cannabis hyperemesis syndrome"
            },
            {
              "id": "4ozic",
              "legacyId": "s5-g2-i7",
              "priority": false,
              "text": "Screen for substance use with validated instruments (AUDIT-C, CAGE, DAST) and state how results guide referral"
            },
            {
              "id": "swuhld",
              "legacyId": "s5-g2-i8",
              "priority": false,
              "text": "Evaluate a patient with substance use for co-occurring psychiatric disorders and state the principles of dual diagnosis treatment"
            },
            {
              "id": "1l93bhm",
              "legacyId": "s5-g2-i9",
              "priority": false,
              "text": "State the principles of harm reduction and the role of peer support and 12-step programs in recovery"
            }
          ]
        }
      ]
    },
    {
      "num": "06",
      "title": "Personality, eating, somatic, sleep and impulse control disorders",
      "blurb": "Personality disorders by cluster, eating disorders and refeeding, somatic symptom and related disorders, sleep-wake disorders, and impulse control disorders.",
      "groups": [
        {
          "title": "Personality disorders",
          "items": [
            {
              "id": "1glaluk",
              "legacyId": "s6-g1-i1",
              "priority": true,
              "text": "Distinguish the personality disorder clusters (A: odd/eccentric; B: dramatic/emotional; C: anxious/fearful) and name the disorders in each"
            },
            {
              "id": "fctozo",
              "legacyId": "s6-g1-i2",
              "priority": false,
              "text": "Distinguish borderline personality disorder from bipolar disorder and from posttraumatic stress disorder by pattern, course, and triggers"
            },
            {
              "id": "plw3gt",
              "legacyId": "s6-g1-i3",
              "priority": true,
              "text": "Manage borderline personality disorder, including dialectical behavior therapy as first-line treatment, and state the principles of managing self-harm and splitting on the ward"
            },
            {
              "id": "3naujw",
              "legacyId": "s6-g1-i4",
              "priority": false,
              "text": "Recognize antisocial personality disorder and distinguish it from conduct disorder and from psychopathy as a construct"
            },
            {
              "id": "wjlfxm",
              "legacyId": "s6-g1-i5",
              "priority": false,
              "text": "Recognize schizoid, schizotypal, and paranoid personality disorders and distinguish each from schizophrenia"
            },
            {
              "id": "141rfmh",
              "legacyId": "s6-g1-i6",
              "priority": false,
              "text": "Recognize narcissistic, histrionic, avoidant, dependent, and obsessive-compulsive personality disorders by their core interpersonal patterns"
            }
          ]
        },
        {
          "title": "Eating disorders",
          "items": [
            {
              "id": "8aptqh",
              "legacyId": "s6-g2-i1",
              "priority": true,
              "text": "Diagnose anorexia nervosa, bulimia nervosa, and binge eating disorder using DSM-5-TR criteria, including the weight and behavioral thresholds"
            },
            {
              "id": "1y1t4ej",
              "legacyId": "s6-g2-i2",
              "priority": false,
              "text": "Recognize the medical complications of eating disorders, including electrolyte abnormalities, cardiac complications, and bone loss, and state the monitoring required"
            },
            {
              "id": "ipsryi",
              "legacyId": "s6-g2-i3",
              "priority": true,
              "text": "Manage refeeding in a malnourished patient, including the risk of refeeding syndrome, and state the monitoring and replacement strategy"
            },
            {
              "id": "1leyit6",
              "legacyId": "s6-g2-i4",
              "priority": false,
              "text": "Manage bulimia nervosa with selective serotonin reuptake inhibitors and cognitive behavioral therapy, and state the dental and electrolyte complications"
            },
            {
              "id": "1wvj04f",
              "legacyId": "s6-g2-i5",
              "priority": false,
              "text": "Evaluate an adolescent with suspected eating disorder for secrecy, excessive exercise, and purging behaviors"
            }
          ]
        },
        {
          "title": "Somatic symptom, sleep and impulse control disorders",
          "items": [
            {
              "id": "1ydlmro",
              "legacyId": "s6-g3-i1",
              "priority": true,
              "text": "Distinguish somatic symptom disorder, illness anxiety disorder, and conversion disorder (functional neurological symptom disorder) by their core features and the role of medical evaluation"
            },
            {
              "id": "s61584",
              "legacyId": "s6-g3-i2",
              "priority": false,
              "text": "Distinguish factitious disorder from malingering by the presence or absence of external incentive"
            },
            {
              "id": "37y5qy",
              "legacyId": "s6-g3-i3",
              "priority": false,
              "text": "Recognize dissociative disorders, including dissociative identity disorder and dissociative amnesia, and state their association with trauma"
            },
            {
              "id": "18s85zw",
              "legacyId": "s6-g3-i4",
              "priority": true,
              "text": "Evaluate insomnia, distinguishing primary insomnia from insomnia secondary to mood, anxiety, substance use, and medical causes, and state the first-line treatment"
            },
            {
              "id": "1n1cva7",
              "legacyId": "s6-g3-i5",
              "priority": false,
              "text": "Recognize narcolepsy, obstructive sleep apnea, and restless legs syndrome and state their diagnostic evaluation and treatment"
            },
            {
              "id": "1n8f56b",
              "legacyId": "s6-g3-i6",
              "priority": false,
              "text": "Recognize impulse control disorders, including intermittent explosive disorder, kleptomania, and pyromania, and state their management principles"
            }
          ]
        }
      ]
    },
    {
      "num": "07",
      "title": "Child and adolescent psychiatry and neurocognitive disorders",
      "blurb": "Childhood-onset disorders and the neurocognitive disorders: delirium versus dementia, the dementias, and their workup and management.",
      "groups": [
        {
          "title": "Child and adolescent psychiatry",
          "items": [
            {
              "id": "c7qnv7",
              "legacyId": "s7-g1-i1",
              "priority": true,
              "text": "Diagnose attention-deficit/hyperactivity disorder using DSM-5-TR criteria, including the inattentive and hyperactive-impulsive presentations, and distinguish it from oppositional defiant disorder and learning disorders"
            },
            {
              "id": "12ckbgb",
              "legacyId": "s7-g1-i2",
              "priority": false,
              "text": "Manage attention-deficit/hyperactivity disorder with stimulant and non-stimulant pharmacotherapy and behavioral therapy, and state the monitoring for growth, appetite, sleep, and cardiovascular effects"
            },
            {
              "id": "ylm3rh",
              "legacyId": "s7-g1-i3",
              "priority": false,
              "text": "Recognize autism spectrum disorder by its social communication deficits and restricted, repetitive behaviors, and state the early signs and referral for early intervention"
            },
            {
              "id": "nsrte0",
              "legacyId": "s7-g1-i4",
              "priority": false,
              "text": "Distinguish conduct disorder from oppositional defiant disorder and state the prognostic significance of early-onset conduct disorder"
            },
            {
              "id": "o6l53m",
              "legacyId": "s7-g1-i5",
              "priority": false,
              "text": "Recognize tic disorders and Tourette syndrome and distinguish tics from seizures, stereotypies, and chorea"
            },
            {
              "id": "y6xnyw",
              "legacyId": "s7-g1-i6",
              "priority": false,
              "text": "Evaluate separation anxiety disorder and selective mutism in children and state the first-line treatment"
            },
            {
              "id": "1g8x1ts",
              "legacyId": "s7-g1-i7",
              "priority": false,
              "text": "Recognize intellectual disability and its causes, and state the assessment and support planning"
            },
            {
              "id": "v6vbr1",
              "legacyId": "s7-g1-i8",
              "priority": false,
              "text": "Evaluate enuresis and encopresis in children, distinguishing primary from secondary causes"
            },
            {
              "id": "1qe1jb5",
              "legacyId": "s7-g1-i9",
              "priority": false,
              "text": "Recognize the presentation of depression, anxiety, and psychosis in children and adolescents and state how presentation differs from adults"
            },
            {
              "id": "1j0i2wk",
              "legacyId": "s7-g1-i10",
              "priority": false,
              "text": "Screen an adolescent for substance use, eating disorders, and suicidality using validated instruments and state the confidentiality considerations"
            }
          ]
        },
        {
          "title": "Neurocognitive disorders",
          "items": [
            {
              "id": "sf6heo",
              "legacyId": "s7-g2-i1",
              "priority": true,
              "text": "Distinguish delirium from dementia by onset, course, attention, and level of consciousness, and state the urgent evaluation for delirium"
            },
            {
              "id": "1hmyuza",
              "legacyId": "s7-g2-i2",
              "priority": false,
              "text": "Evaluate delirium, including the common medical causes (infection, medications, metabolic derangement, withdrawal) and the management principles including treating the underlying cause"
            },
            {
              "id": "fc9h17",
              "legacyId": "s7-g2-i3",
              "priority": true,
              "text": "Diagnose major neurocognitive disorder (dementia) using DSM-5-TR criteria and distinguish Alzheimer disease, Lewy body dementia, frontotemporal dementia, and vascular dementia by presentation and course"
            },
            {
              "id": "1mmbplu",
              "legacyId": "s7-g2-i4",
              "priority": false,
              "text": "Recognize the neuropsychiatric features of dementia, including depression, psychosis, and agitation, and state the nonpharmacologic and pharmacologic management"
            },
            {
              "id": "11e4oq4",
              "legacyId": "s7-g2-i5",
              "priority": false,
              "text": "Manage Alzheimer disease with cholinesterase inhibitors and memantine, stating their indications, adverse effects, and monitoring"
            },
            {
              "id": "rvtntq",
              "legacyId": "s7-g2-i6",
              "priority": false,
              "text": "Recognize Lewy body dementia by its features (visual hallucinations, parkinsonism, fluctuating cognition, sensitivity to antipsychotics) and state the treatment cautions"
            },
            {
              "id": "hpg1pq",
              "legacyId": "s7-g2-i7",
              "priority": false,
              "text": "Evaluate mild neurocognitive impairment and distinguish it from normal aging and from pseudodementia due to depression"
            },
            {
              "id": "gsh1xh",
              "legacyId": "s7-g2-i8",
              "priority": false,
              "text": "Counsel a family on dementia diagnosis, prognosis, safety planning, and caregiver support"
            }
          ]
        }
      ]
    },
    {
      "num": "08",
      "title": "Psychopharmacology",
      "blurb": "Antidepressants, mood stabilizers, antipsychotics, anxiolytics, stimulants, and addiction pharmacotherapy: indications, mechanisms, adverse effects, monitoring, and interactions.",
      "groups": [
        {
          "title": "Antidepressants and mood stabilizers",
          "items": [
            {
              "id": "7ef0jq",
              "legacyId": "s8-g1-i1",
              "priority": true,
              "text": "Select first-line pharmacotherapy for major depressive disorder, distinguishing selective serotonin reuptake inhibitors from serotonin-norepinephrine reuptake inhibitors by indication and side-effect profile"
            },
            {
              "id": "1l67wlg",
              "legacyId": "s8-g1-i2",
              "priority": false,
              "text": "Recognize serotonin syndrome by its features (hyperthermia, clonus, agitation, autonomic instability) and state the precipitants and management"
            },
            {
              "id": "2y4xjx",
              "legacyId": "s8-g1-i3",
              "priority": false,
              "text": "State the adverse effects, discontinuation syndrome, and drug interactions of selective serotonin reuptake inhibitors, including hyponatremia and increased bleeding risk"
            },
            {
              "id": "2rupdt",
              "legacyId": "s8-g1-i4",
              "priority": false,
              "text": "State the indications, adverse effects, and monitoring requirements for tricyclic antidepressants and monoamine oxidase inhibitors, including the dietary restrictions for monoamine oxidase inhibitors"
            },
            {
              "id": "ymiob3",
              "legacyId": "s8-g1-i5",
              "priority": true,
              "text": "Manage lithium therapy, including the therapeutic range, monitoring of renal and thyroid function, signs of toxicity, and drug interactions that raise lithium levels"
            },
            {
              "id": "c1s7mn",
              "legacyId": "s8-g1-i6",
              "priority": false,
              "text": "State the indications, adverse effects, and monitoring for valproate, lamotrigine, and carbamazepine, including teratogenicity and the lamotrigine rash titration"
            },
            {
              "id": "15gkv0y",
              "legacyId": "s8-g1-i7",
              "priority": false,
              "text": "Distinguish the mechanisms of action of antidepressants, mood stabilizers, and antipsychotics at the receptor level"
            }
          ]
        },
        {
          "title": "Antipsychotics, anxiolytics, stimulants and addiction pharmacotherapy",
          "items": [
            {
              "id": "1129dmj",
              "legacyId": "s8-g2-i1",
              "priority": true,
              "text": "Compare first-generation and second-generation antipsychotics by receptor profile, efficacy, extrapyramidal effects, metabolic effects, and QT prolongation"
            },
            {
              "id": "1ilg8aw",
              "legacyId": "s8-g2-i2",
              "priority": false,
              "text": "State the metabolic monitoring required for patients on second-generation antipsychotics, including weight, glucose, lipids, and blood pressure"
            },
            {
              "id": "1lum1lb",
              "legacyId": "s8-g2-i3",
              "priority": false,
              "text": "State the indications, adverse effects, and dependence risks of benzodiazepines and the principles of tapering"
            },
            {
              "id": "1sixnr",
              "legacyId": "s8-g2-i4",
              "priority": false,
              "text": "State the indications and monitoring for stimulant medications, including cardiovascular screening and growth monitoring in children"
            },
            {
              "id": "nsncb1",
              "legacyId": "s8-g2-i5",
              "priority": true,
              "text": "State the pharmacotherapy of opioid use disorder, including buprenorphine, methadone, and naltrexone, and distinguish their mechanisms, settings, and contraindications"
            },
            {
              "id": "1vwvjcm",
              "legacyId": "s8-g2-i6",
              "priority": false,
              "text": "State the pharmacotherapy of nicotine dependence, including varenicline, bupropion, and nicotine replacement, and their contraindications"
            },
            {
              "id": "12v1y8k",
              "legacyId": "s8-g2-i7",
              "priority": false,
              "text": "Recognize drug-drug interactions relevant to psychopharmacology, including cytochrome P450 effects and QT-prolonging combinations"
            },
            {
              "id": "a5xan6",
              "legacyId": "s8-g2-i8",
              "priority": false,
              "text": "State the washout periods and cross-taper principles when switching between antidepressants, antipsychotics, and monoamine oxidase inhibitors"
            }
          ]
        }
      ]
    },
    {
      "num": "09",
      "title": "Psychotherapy, emergency psychiatry, legal and ethical issues, and systems",
      "blurb": "Psychotherapy modalities, emergency psychiatry and levels of care, legal and ethical issues including commitment and Tarasoff, consultation-liaison psychiatry, and systems of care.",
      "groups": [
        {
          "title": "Psychotherapy",
          "items": [
            {
              "id": "fqcou9",
              "legacyId": "s9-g1-i1",
              "priority": true,
              "text": "Distinguish cognitive behavioral therapy, dialectical behavior therapy, psychodynamic psychotherapy, supportive psychotherapy, interpersonal therapy, and motivational interviewing by their core techniques and indications"
            },
            {
              "id": "1y0zssy",
              "legacyId": "s9-g1-i2",
              "priority": false,
              "text": "State the first-line psychotherapy for major depressive disorder, panic disorder, posttraumatic stress disorder, obsessive-compulsive disorder, and borderline personality disorder"
            },
            {
              "id": "9io3t3",
              "legacyId": "s9-g1-i3",
              "priority": false,
              "text": "Describe the principles of family therapy and group therapy and state their roles in psychiatric care"
            },
            {
              "id": "1hy9gxj",
              "legacyId": "s9-g1-i4",
              "priority": false,
              "text": "State the indications for electroconvulsive therapy and transcranial magnetic stimulation and their adverse effects"
            }
          ]
        },
        {
          "title": "Emergency psychiatry",
          "items": [
            {
              "id": "i0r873",
              "legacyId": "s9-g2-i1",
              "priority": true,
              "text": "Manage the acutely agitated patient, including verbal de-escalation, the indications for chemical and physical restraint, and the monitoring required during restraint"
            },
            {
              "id": "doa5km",
              "legacyId": "s9-g2-i2",
              "priority": false,
              "text": "State the indications for seclusion and restraint and the documentation and time limits required"
            },
            {
              "id": "q90gfq",
              "legacyId": "s9-g2-i3",
              "priority": false,
              "text": "Evaluate a patient who presents after a suicide attempt, including medical stabilization, psychiatric assessment, and disposition"
            },
            {
              "id": "1uq82pv",
              "legacyId": "s9-g2-i4",
              "priority": false,
              "text": "State the criteria for inpatient psychiatric admission versus outpatient management and the levels of care (outpatient, intensive outpatient, partial hospitalization, inpatient)"
            },
            {
              "id": "1bgsxwh",
              "legacyId": "s9-g2-i5",
              "priority": false,
              "text": "Recognize medical emergencies that present with psychiatric symptoms, including catatonia, neuroleptic malignant syndrome, serotonin syndrome, and delirium"
            }
          ]
        },
        {
          "title": "Legal, ethical and systems issues",
          "items": [
            {
              "id": "1zzqe7",
              "legacyId": "s9-g3-i1",
              "priority": true,
              "text": "State the criteria for involuntary psychiatric hospitalization and the physician's role in the commitment process, including emergency detention and the right to a hearing"
            },
            {
              "id": "k8n47d",
              "legacyId": "s9-g3-i2",
              "priority": false,
              "text": "State the duty to warn and protect (Tarasoff), including when confidentiality may be breached and to whom the warning is given"
            },
            {
              "id": "1aaclv9",
              "legacyId": "s9-g3-i3",
              "priority": false,
              "text": "State the principles of informed consent in psychiatry and the assessment of decision-making capacity for treatment and for refusal of treatment"
            },
            {
              "id": "lwuun8",
              "legacyId": "s9-g3-i4",
              "priority": false,
              "text": "Distinguish decisional capacity from legal competence and state who determines each"
            },
            {
              "id": "vfqf2l",
              "legacyId": "s9-g3-i5",
              "priority": false,
              "text": "Describe confidentiality in psychiatry, including its limits (harm to self, harm to others, child abuse, and court orders) and the handling of adolescent confidentiality"
            },
            {
              "id": "3246bj",
              "legacyId": "s9-g3-i6",
              "priority": false,
              "text": "State the principles of advance directives and psychiatric advance directives"
            }
          ]
        },
        {
          "title": "Consultation-liaison and cross-cutting issues",
          "items": [
            {
              "id": "pkbuty",
              "legacyId": "s9-g4-i1",
              "priority": true,
              "text": "Evaluate depression and anxiety in a patient with medical illness, distinguishing primary psychiatric disorder from adjustment to illness and from medication or disease effects"
            },
            {
              "id": "rrynr2",
              "legacyId": "s9-g4-i2",
              "priority": false,
              "text": "Recognize catatonia in a medically ill patient and state the evaluation and first-line treatment"
            },
            {
              "id": "1i254mv",
              "legacyId": "s9-g4-i3",
              "priority": false,
              "text": "Recognize the neuropsychiatric side effects of medical drugs, including corticosteroids, interferon, and anticholinergic agents"
            },
            {
              "id": "1jlaydj",
              "legacyId": "s9-g4-i4",
              "priority": false,
              "text": "State the principles of palliative psychiatry, including the assessment of depression, anxiety, and delirium at the end of life"
            },
            {
              "id": "1ao5hhv",
              "legacyId": "s9-g4-i5",
              "priority": false,
              "text": "Apply a biopsychosocial formulation to a patient with medical illness and psychiatric symptoms"
            },
            {
              "id": "9cx98s",
              "legacyId": "s9-g4-i6",
              "priority": false,
              "text": "Identify disparities in mental health care by race, ethnicity, socioeconomic status, and geography, and state how stigma and access barriers change the clinical plan"
            },
            {
              "id": "1st9dnd",
              "legacyId": "s9-g4-i7",
              "priority": false,
              "text": "Describe the roles of the multidisciplinary psychiatric team and the principles of collaborative care in primary care settings"
            }
          ]
        }
      ]
    }
  ]
};
