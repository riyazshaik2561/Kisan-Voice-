const $ = (id) => document.getElementById(id);
const lang = () => $('language').value;
const copy = {
  'yellow': {
    intent:'CROP CARE',
    en:{title:'Check the pattern before treating yellow leaves',text:'Yellow leaves can be caused by excess water, poor drainage, nutrient deficiency, pests or disease. The right action depends on the crop and the pattern of damage.',steps:['Check whether older leaves or new leaves are turning yellow.','Look at the underside of leaves for insects, eggs or sticky patches.','Check soil moisture and make sure water is not standing around the roots.','Take clear photos and show them to your local agriculture extension officer before applying chemicals.'],safety:'Do not spray pesticides based only on this general symptom. Use a locally recommended diagnosis and follow the product label.'},
    te:{title:'ఆకులు పసుపు రంగులోకి మారితే ముందుగా కారణం గుర్తించండి',text:'అధిక నీరు, నీరు నిల్వ ఉండటం, పోషకాల లోపం, పురుగులు లేదా వ్యాధుల వల్ల ఆకులు పసుపు రంగులోకి మారవచ్చు. పంట మరియు లక్షణాల ఆధారంగా సరైన చర్య మారుతుంది.',steps:['పాత ఆకులా, కొత్త ఆకులా పసుపు రంగులోకి మారుతున్నాయో చూడండి.','ఆకుల వెనుక భాగంలో పురుగులు లేదా గుడ్లు ఉన్నాయో పరిశీలించండి.','నేలలో తేమను, మొక్కల దగ్గర నీరు నిల్వ ఉందో లేదో చూడండి.','మందులు వాడే ముందు ఫోటోలు తీసి స్థానిక వ్యవసాయ అధికారికి చూపించండి.'],safety:'ఈ సాధారణ లక్షణం ఆధారంగా మాత్రమే పురుగుమందులు పిచికారీ చేయవద్దు. స్థానిక నిపుణుల సలహా తీసుకోండి.'},
    hi:{title:'पीली पत्तियों का कारण पहले पहचानें',text:'अधिक पानी, खराब जल निकासी, पोषक तत्वों की कमी, कीट या रोग से पत्तियाँ पीली हो सकती हैं। सही उपाय फसल और लक्षणों पर निर्भर करता है।',steps:['देखें कि पुरानी पत्तियाँ पीली हैं या नई पत्तियाँ।','पत्तियों के नीचे कीट, अंडे या चिपचिपे निशान देखें।','मिट्टी की नमी जाँचें और जड़ों के पास पानी जमा न होने दें।','रसायन डालने से पहले फोटो लेकर स्थानीय कृषि अधिकारी को दिखाएँ।'],safety:'केवल इस सामान्य लक्षण के आधार पर कीटनाशक का छिड़काव न करें। स्थानीय विशेषज्ञ की सलाह लें।'}
  },
  'soil': {
    intent:'SOIL HEALTH',
    en:{title:'Build healthier soil step by step',text:'Healthy soil supports strong roots and better water retention. Soil needs differ by location, crop and season, so a soil test is the best starting point.',steps:['Get a soil test through a nearby soil testing laboratory or agriculture office.','Add well-decomposed farmyard manure or compost where suitable.','Rotate crops and consider locally suitable legumes.','Avoid burning crop residue; use a locally recommended residue-management method.'],safety:'Apply fertilisers and soil amendments based on a soil test and local agricultural recommendations.'},
    te:{title:'నేల ఆరోగ్యాన్ని మెరుగుపరచడానికి దశలవారీగా చర్యలు తీసుకోండి',text:'ఆరోగ్యకరమైన నేల బలమైన వేర్లు, మెరుగైన నీటి నిల్వకు సహాయపడుతుంది. నేల పరీక్షతో ప్రారంభించడం మంచిది.',steps:['సమీపంలోని నేల పరీక్షా కేంద్రం లేదా వ్యవసాయ కార్యాలయంలో నేల పరీక్ష చేయించండి.','అవసరమైతే బాగా కుళ్లిన పశువుల ఎరువు లేదా కంపోస్ట్ వాడండి.','పంట మార్పిడి చేయండి; స్థానికంగా అనుకూలమైన పప్పుధాన్యాలను పరిగణించండి.','పంట అవశేషాలను కాల్చకుండా స్థానికంగా సూచించిన పద్ధతిని అనుసరించండి.'],safety:'ఎరువులు, నేల సవరణ పదార్థాలను నేల పరీక్ష మరియు స్థానిక సిఫార్సుల ఆధారంగా మాత్రమే వాడండి.'},
    hi:{title:'मिट्टी की सेहत धीरे-धीरे सुधारें',text:'स्वस्थ मिट्टी मजबूत जड़ों और पानी रोकने में मदद करती है। शुरुआत मिट्टी की जाँच से करना बेहतर है।',steps:['नजदीकी मिट्टी परीक्षण प्रयोगशाला या कृषि कार्यालय से जाँच करवाएँ।','जरूरत के अनुसार अच्छी तरह सड़ी गोबर खाद या कम्पोस्ट डालें।','फसल चक्र अपनाएँ और स्थानीय रूप से उपयुक्त दलहनी फसल पर विचार करें।','फसल अवशेष न जलाएँ; स्थानीय सलाह के अनुसार उनका प्रबंधन करें।'],safety:'उर्वरक और मिट्टी सुधारक का उपयोग मिट्टी परीक्षण और स्थानीय कृषि सलाह के अनुसार करें।'}
  },
  'water': {
    intent:'WATER MANAGEMENT',
    en:{title:'Use irrigation water more efficiently',text:'Water needs vary with crop, soil, growth stage and weather. Improving field water management can reduce avoidable loss.',steps:['Check soil moisture before irrigating instead of following a fixed guess.','Repair leaks in pipes and channels.','Where suitable and affordable, ask an agriculture officer about drip or sprinkler systems.','Irrigate during cooler parts of the day when practical, while following crop-specific advice.'],safety:'Do not let a generic schedule replace crop-specific irrigation advice. Avoid waterlogging and follow local water-use rules.'},
    te:{title:'సాగునీటిని సమర్థంగా ఉపయోగించండి',text:'పంట, నేల, పెరుగుదల దశ మరియు వాతావరణాన్ని బట్టి నీటి అవసరం మారుతుంది. పొలంలో నీటి నిర్వహణ మెరుగుపరచడం వల్ల వృథా తగ్గుతుంది.',steps:['ఊహతో కాకుండా నీరు పెట్టే ముందు నేల తేమను పరిశీలించండి.','పైపులు, కాలువల్లో లీకేజీలను సరిచేయండి.','అనుకూలమైతే డ్రిప్ లేదా స్ప్రింక్లర్ విధానాల గురించి వ్యవసాయ అధికారిని అడగండి.','సాధ్యమైనప్పుడు చల్లని సమయాల్లో నీరు పెట్టండి; పంటకు తగిన సలహా పాటించండి.'],safety:'సాధారణ షెడ్యూల్‌ను పంటకు ప్రత్యేకమైన సలహాకు బదులుగా ఉపయోగించవద్దు. నీరు నిల్వ కాకుండా చూడండి.'},
    hi:{title:'सिंचाई के पानी का बेहतर उपयोग करें',text:'पानी की जरूरत फसल, मिट्टी, बढ़ने की अवस्था और मौसम पर निर्भर करती है। खेत में पानी का बेहतर प्रबंधन नुकसान घटा सकता है।',steps:['सिर्फ अनुमान से नहीं, सिंचाई से पहले मिट्टी की नमी जाँचें।','पाइप और नालियों के रिसाव ठीक करें।','उपयुक्त होने पर ड्रिप या स्प्रिंकलर के बारे में कृषि अधिकारी से पूछें।','संभव हो तो दिन के ठंडे समय में सिंचाई करें और फसल-विशेष सलाह मानें।'],safety:'सामान्य समय-सारणी को फसल-विशेष सलाह का विकल्प न मानें। खेत में पानी जमा न होने दें।'}
  },
  'storage': {
    intent:'POST-HARVEST',
    en:{title:'Protect harvested grain from moisture and pests',text:'Safe storage starts with clean, dry grain and a clean, dry storage space. Local crop and storage conditions matter.',steps:['Dry grain to the moisture level recommended for that crop and local storage system.','Clean and dry the storage area before filling it.','Use clean, suitable containers or bags and keep them off damp floors.','Inspect stored grain regularly for moisture, insects and rodent damage.'],safety:'Do not mix chemicals or fumigants into grain. Fumigation should only be handled by trained, authorised personnel.'},
    te:{title:'కోత తర్వాత ధాన్యాన్ని తేమ, పురుగుల నుంచి కాపాడండి',text:'సురక్షిత నిల్వకు శుభ్రమైన, పొడిగా ఉన్న ధాన్యం మరియు నిల్వ ప్రదేశం అవసరం. పంటను బట్టి నిల్వ విధానం మారుతుంది.',steps:['ఆ పంటకు, స్థానిక నిల్వ విధానానికి సూచించిన తేమ స్థాయికి ధాన్యాన్ని ఆరబెట్టండి.','నిల్వ ప్రదేశాన్ని నింపే ముందు శుభ్రం చేసి పొడిగా ఉంచండి.','శుభ్రమైన సంచులు లేదా పాత్రలు వాడి తడి నేలపై నేరుగా పెట్టవద్దు.','తేమ, పురుగులు, ఎలుకల నష్టాన్ని క్రమం తప్పకుండా పరిశీలించండి.'],safety:'ధాన్యంలో రసాయనాలు లేదా ఫ్యూమిగెంట్లు కలపవద్దు. ఫ్యూమిగేషన్ శిక్షణ పొందిన, అనుమతి ఉన్నవారే చేయాలి.'},
    hi:{title:'कटाई के बाद अनाज को नमी और कीटों से बचाएँ',text:'सुरक्षित भंडारण के लिए साफ और सूखा अनाज तथा साफ, सूखी जगह जरूरी है। भंडारण तरीका फसल के अनुसार बदलता है।',steps:['फसल और स्थानीय भंडारण प्रणाली के अनुसार अनाज को सुझाए गए नमी स्तर तक सुखाएँ।','अनाज रखने से पहले जगह साफ और सूखी करें।','साफ उपयुक्त बोरे या डिब्बे रखें और गीले फर्श से दूर रखें।','नमी, कीट और चूहों से नुकसान के लिए नियमित जाँच करें।'],safety:'अनाज में रसायन या फ्यूमिगेंट न मिलाएँ। फ्यूमिगेशन केवल प्रशिक्षित और अधिकृत व्यक्ति करें।'}
  },
  'fallback': {
    intent:'GENERAL FARM QUESTION',
    en:{title:'Let’s make your question more specific',text:'I can currently help with common guidance about yellow leaves, soil health, water management and grain storage. This prototype does not diagnose crop disease or fetch live prices or weather.',steps:['Tell me the crop name.','Describe what you can see (for example: yellow spots, wilting or insects).','Mention your district and how long the issue has been happening.','For urgent crop damage, contact your local agriculture extension officer or KVK.'],safety:'Do not make costly crop-treatment decisions from an unverified online answer.'},
    te:{title:'మీ ప్రశ్నను కొంచెం వివరంగా చెప్పండి',text:'ప్రస్తుతం పసుపు ఆకులు, నేల ఆరోగ్యం, నీటి నిర్వహణ, ధాన్యం నిల్వ గురించి సాధారణ సమాచారం ఇవ్వగలను. ఈ నమూనా పంట వ్యాధిని నిర్ధారించదు; ప్రత్యక్ష ధరలు లేదా వాతావరణ సమాచారం ఇవ్వదు.',steps:['పంట పేరు చెప్పండి.','ఏ లక్షణం కనిపిస్తుందో వివరించండి.','మీ జిల్లా, సమస్య ఎప్పటి నుంచి ఉందో చెప్పండి.','తీవ్రమైన సమస్యకు స్థానిక వ్యవసాయ అధికారి లేదా కృషి విజ్ఞాన కేంద్రాన్ని సంప్రదించండి.'],safety:'ధృవీకరించని ఆన్‌లైన్ సమాధానంతో ఖరీదైన పంట చికిత్స నిర్ణయాలు తీసుకోవద్దు.'},
    hi:{title:'अपना सवाल थोड़ा और स्पष्ट बताएँ',text:'अभी मैं पीली पत्तियों, मिट्टी की सेहत, पानी प्रबंधन और अनाज भंडारण पर सामान्य जानकारी दे सकता हूँ। यह प्रोटोटाइप रोग की पुष्टि, लाइव कीमत या मौसम नहीं बताता।',steps:['फसल का नाम बताएँ।','दिख रहे लक्षण बताएँ।','अपना जिला और समस्या कब से है, बताएँ।','गंभीर नुकसान के लिए स्थानीय कृषि अधिकारी या कृषि विज्ञान केंद्र से संपर्क करें।'],safety:'अप्रमाणित ऑनलाइन जवाब के आधार पर महँगा उपचार न करें।'}
  }
};
let currentAnswer = null;
function classify(q){
 const s=q.toLowerCase();
 if(/yellow|turning yellow|पील|पीली|पीला|పసుపు|పచ్చగా మార|ఆకులు.*రంగు/.test(s)) return 'yellow';
 if(/soil|మట్టి|నేల|मिट्टी|खाद|compost|fertili[sz]er/.test(s)) return 'soil';
 if(/water|irrigat|నీరు|సాగు నీరు|पानी|सिंचाई|డ్రిప్/.test(s)) return 'water';
 if(/stor|grain|harvest|ధాన్యం|నిల్వ|भंडार|अनाज|कटाई/.test(s)) return 'storage';
 return 'fallback';
}
function ask(q){
 if(!q.trim()) return;
 const key=classify(q), language=lang().startsWith('te')?'te':lang().startsWith('hi')?'hi':'en';
 const a=copy[key][language]; currentAnswer=a;
 $('emptyState').classList.add('hidden'); $('answerCard').classList.remove('hidden');
 $('intentTag').textContent=copy[key].intent; $('answerTitle').textContent=a.title; $('answerText').textContent=a.text;
 $('answerSteps').innerHTML=''; a.steps.forEach(step=>{const li=document.createElement('li');li.textContent=step;$('answerSteps').appendChild(li)});
 $('safetyText').textContent=a.safety; $('voiceStatus').textContent='Question received. Your guidance is ready.'; $('questionInput').value='';
}
function speak(text){
 if(!('speechSynthesis' in window)){ $('voiceStatus').textContent='Speech playback is not supported in this browser.'; return; }
 window.speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text); u.lang=lang(); u.rate=.92; window.speechSynthesis.speak(u);
}
$('askForm').addEventListener('submit',e=>{e.preventDefault();ask($('questionInput').value)});
document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>ask(b.dataset.question)));
$('micBtn').addEventListener('click',()=>{
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){$('voiceStatus').textContent='Voice input is not supported here. Please use the text box or open this page in Chrome.';return;}
 const rec=new SR(); rec.lang=lang(); rec.interimResults=false; rec.maxAlternatives=1;
 $('micBtn').classList.add('listening'); $('micLabel').textContent='Listening...'; $('wave').classList.add('active'); $('voiceStatus').textContent='Listening. Speak clearly now.';
 rec.onresult=e=>{const q=e.results[0][0].transcript;$('questionInput').value=q;$('voiceStatus').textContent='Heard: '+q;ask(q)};
 rec.onerror=e=>{$('voiceStatus').textContent='Microphone issue: '+e.error+'. You can type your question instead.'};
 rec.onend=()=>{$('micBtn').classList.remove('listening');$('micLabel').textContent='Tap to speak';$('wave').classList.remove('active')};
 try{rec.start()}catch(e){$('voiceStatus').textContent='Could not start microphone. Please try again.'}
});
$('speakBtn').addEventListener('click',()=>{if(currentAnswer)speak(currentAnswer.title+'. '+currentAnswer.text+'. '+currentAnswer.steps.join('. ')+'. '+currentAnswer.safety)});
$('copyBtn').addEventListener('click',async()=>{if(!currentAnswer)return;const t=currentAnswer.title+'\n'+currentAnswer.text+'\n'+currentAnswer.steps.map((s,i)=>(i+1)+'. '+s).join('\n')+'\nImportant: '+currentAnswer.safety;try{await navigator.clipboard.writeText(t);$('copyBtn').textContent='Copied!'}catch(e){$('copyBtn').textContent='Copy unavailable'}});
$('helpBtn').addEventListener('click',()=>$('helpDialog').showModal());$('closeHelp').addEventListener('click',()=>$('helpDialog').close());
$('language').addEventListener('change',()=>{if(currentAnswer){$('voiceStatus').textContent='Language changed. Ask again to receive the answer in the new language.'}});
