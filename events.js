/* Times are local to Edathala. Undated sequences follow the item above. */
const ceremonies = (() => {
  const chief = ['ഇടപ്പള്ളി മന ബ്രഹ്മശ്രീ ദേവൻ നാരായണൻ നമ്പൂതിരിപ്പാടിന്റെ മുഖ്യകാർമ്മികത്വത്തിൽ', 'Led by Brahmasree Devan Narayanan Namboothirippad of Edappally Mana'];
  const row = (time, ml, en, note = []) => ({time, title:[ml,en], note});
  const start = [
    row('05:30','നടതുറക്കൽ, നിർമ്മാല്യദർശനം','Temple opening and Nirmalya Darshan'),
    row('06:00','ഗണപതിഹോമം','Ganapathi Homam'),
    row('07:00','ഉഷഃപൂജ','Usha Pooja')
  ];
  const evening = row('18:30','ദീപാരാധന','Deeparadhana');
  const normal = row('usual','പതിവുപൂജകൾ','Regular temple poojas');
  const lalitha = ['ലളിതസഹസ്രനാമ ലക്ഷാർച്ചന','Lalitha Sahasranama Laksharchana'];
  return [
    {day:['തിങ്കൾ','Monday'],short:['തിങ്കൾ','Mon'],star:['രോഹിണി','Rohini'],events:[
      ...start,
      row('08:30','ഉച്ചപൂജ','Ucha Pooja'),
      row('7.00','ശ്രീമദ് ദേവീ മാഹാത്മ്യ പാരായണവും ആധ്യാത്മിക പ്രഭാഷണവും','Devi Mahatmyam recital and spiritual discourse',['ഭാഗവതപ്രിയ ശ്രീമതി ആനന്ദവല്ലി നാരായണൻ','By Bhagavathapriya Smt. Anandavalli Narayanan']),
      evening,
      row('after','ഭുവനേശ്വരി ദേവിക്ക് പൂമൂടൽ ദർശനം','Poomoodal Darshan for Bhuvaneshwari Devi'),
      row('after','ഭക്തിഗാനസുധ','Devotional songs')
    ]},
    {day:['ചൊവ്വ','Tuesday'],short:['ചൊവ്വ','Tue'],star:['മകീര്യം','Makayiram'],events:[
      ...start, row('08:00','ഉച്ചപൂജ','Ucha Pooja'),
      row('08:30','മൃത്യുഞ്ജയഹോമം','Mrityunjaya Homam',['ദുരിതമുക്തിക്കും മൃത്യുദോഷനിവാരണത്തിനും രോഗശാന്തിക്കുമായുള്ള പ്രാർത്ഥന','Prayers for relief from adversity, protection and healing']),
      row('09:00','നാരായണീയ പാരായണം','Narayaneeyam recital',['ശ്രീ ദുർഗ്ഗാ നാരായണീയ സമിതി, തേവയ്ക്കൽ','Sree Durga Narayaneeya Samithi, Thevakkal']),
      evening,
      row('after','മോഹിനിയാട്ടം','Mohiniyattam',['കുമാരി അമേയ അജിത്ത്. നൃത്തസംവിധാനം കലാമണ്ഡലം അർച്ചന ബാബുരാജ്, ചിലങ്ക നൃത്തവിദ്യാലയം, എടത്തല.','Performed by Ameya Ajith. Choreography by Kalamandalam Archana Baburaj, Chilanka Nrithavidyalayam, Edathala.'])
    ]},
    {day:['ബുധൻ','Wednesday'],short:['ബുധൻ','Wed'],star:['തിരുവാതിര','Thiruvathira'],events:[
      normal,
      row('09:00','സുദർശനഹോമം','Sudarshana Homam'),
      row('17:30','പ്രാസാദശുദ്ധിക്രിയകൾ','Prasada Shuddhi rituals',['ഗണപതിപൂജ, രാക്ഷോഘ്നഹോമം, വാസ്തുഹോമം, അസ്ത്രകലശപൂജ, വാസ്തുബലി, വാസ്തുപുണ്യാഹം. '+chief[0]+'.','Ganapathi Pooja, Rakshoghna Homam, Vasthu Homam, Asthra Kalasha Pooja, Vasthubali and Vasthu Punyaham. '+chief[1]+'.']),
      evening, row('after','ഭജന','Bhajan')
    ]},
    {day:['വ്യാഴം','Thursday'],short:['വ്യാഴം','Thu'],star:['പുണർതം','Punartham'],events:[
      normal, start[2],
      row('07:30','ബിംബശുദ്ധിക്രിയകൾ','Bimba Shuddhi rituals',['ചതുഃശുദ്ധി, ധാര, പഞ്ചഗവ്യം, പഞ്ചകം എന്നിവയുടെ കലശപൂജയും കലശാഭിഷേകവും. '+chief[0]+'.','Kalasha Pooja and Kalashabhishekam for Chathushuddhi, Dhara, Panchagavyam and Panchakam. '+chief[1]+'.']),
      evening, row('after','തിരുവാതിരകളി','Thiruvathirakali',['തരംഗിണി തിരുവാതിര, കുഞ്ചാട്ടുകര','Tharangini Thiruvathira, Kunjattukara'])
    ]},
    {day:['വെള്ളി','Friday'],short:['വെള്ളി','Fri'],star:['പൂയം','Pooyam'],events:[
      normal, row('06:30',...lalitha,['ഉച്ചയ്ക്ക് 12.00 വരെ','Until noon']),row('16:00',...lalitha,['വൈകിട്ട് 6.30 വരെ','Until 6.30 pm']),
      row('after','ദീപാരാധന, കലശാഭിഷേകം','Deeparadhana and Kalashabhishekam')
    ]},
    {day:['ശനി','Saturday'],short:['ശനി','Sat'],star:['ആയില്യം','Ayilyam'],events:[
      normal,
      row('09:00','ക്ഷീരധാര','Ksheeradhara',[chief[0]+'. രോഗശമനത്തിനും ഉദ്ദിഷ്ടകാര്യസിദ്ധിക്കും സർവ്വാഭീഷ്ടസിദ്ധിക്കുമായുള്ള പ്രാർത്ഥന.',chief[1]+'. Prayers for healing and the fulfilment of wishes.']),
      evening,
      row('after','സർപ്പബലി','Sarpabali',['ആമേടമംഗലം ബ്രഹ്മശ്രീ വിഷ്ണു നമ്പൂതിരിയുടെ മുഖ്യകാർമ്മികത്വത്തിൽ. സർപ്പദോഷം മൂലമുള്ള ശാരീരികവും മാനസികവുമായ പ്രശ്നങ്ങൾ, വിദ്യാതടസ്സം, കുടുംബപ്രശ്നങ്ങൾ എന്നിവയുടെ പരിഹാരത്തിനും സാമ്പത്തിക ഐശ്വര്യത്തിനും സമാധാനത്തിനുമായുള്ള പ്രാർത്ഥന.','Led by Brahmasree Vishnu Namboothiri of Amedamangalam. Prayers for well-being, progress in education, family harmony, prosperity and peace.'])
    ]},
    {day:['ഞായർ','Sunday'],short:['ഞായർ','Sun'],star:['മകം','Makam'],events:[
      ...start,
      row('08:00','നവകം, പഞ്ചഗവ്യം, കലശം, ഭഗവത്‌സേവ','Navakam, Panchagavyam, Kalasham and Bhagavath Seva',['ഭദ്രകാളിപൂജ, ഗുരുതി. തന്ത്രി '+chief[0]+'.','Bhadrakali Pooja and Guruthi. '+chief[1]+'.']),
      row('10:00','ഉച്ചപൂജ','Ucha Pooja',['ചതുഃശ്ശത നിവേദ്യത്തോടുകൂടി','With Chathushatha Nivedyam']),
      row('11:30','വേട്ടയ്ക്കൊരുമകന് പൂമൂടൽ ദർശനം','Poomoodal Darshan for Vettakkorumakan'),
      row('12:00','കൂറ കൊടുക്കൽ, കൂറയിടൽ, വേട്ടയ്ക്കാരന്റെ ഉച്ചപ്പാട്ട്','Koora Kodukkal, Koorayidal and Vettakkarante Uchapattu'),
      row('after','നാളീകേര സമർപ്പണം','Offering of coconuts'),
      row('13:00','പ്രസാദഊട്ട്','Prasada Oottu · Community meal'),
      row('17:00','തായമ്പക, കൊമ്പുപറ്റ്, കുഴൽപറ്റ്','Thayambaka, Kombupattu and Kuzhalpattu'),
      evening,
      row('19:00','അത്താഴപൂജ, പ്രസാദഊട്ട്','Athazha Pooja and Prasada Oottu'),
      row('19:30','മുല്ലയ്ക്കൽപാട്ട്, എഴുന്നള്ളിപ്പ്, നൃത്തം','Mullakkal Pattu, procession and ritual dance',['താലത്തോടുകൂടിയ എഴുന്നള്ളിപ്പ്, ഈടും കൂറും ചവിട്ടൽ, കളപ്രദക്ഷിണം, കളം പൂജ, കളം പാട്ട്, തിരി ഉഴിച്ചിൽ, കളം മായ്ക്കൽ.','Procession with thalam, Eedum Koorum Chavittal, Kalapradakshinam, Kalam Pooja, Kalam Pattu, Thiri Uzhichil and Kalam Maykkal.']),
      row('after','പന്തീരായിരം നാളീകേരമേറ് ആരംഭം','Pantheerayiram Nalikerameru · Ritual breaking of 12,000 coconuts',['കാരകുറമഠം ശ്രീ രാമചന്ദ്രൻ നായരുടെ നേതൃത്വത്തിൽ','Led by Sri Ramachandran Nair of Karakuramadhom']),
      row('after','കൂറ വലിക്കൽ, കല്പന പറയൽ, കളപ്രസാദ വിതരണം','Koora Valikkal, Kalpana Parayal and distribution of Kalaprasadam'),
      row('end','സമാപനം','Close of the festival')
    ]}
  ];
})();
const offerings = [
  {heading:['ക്ഷീരധാരയും സർപ്പബലിയും','Ksheeradhara and Sarpabali'], body:['ഈ വഴിപാടുകൾ നടത്താൻ താൽപര്യമുള്ളവർ ക്ഷേത്രത്തിൽ നേരത്തേ അറിയിക്കണം.','Devotees wishing to make either offering should notify the temple in advance.'], day:5},
  {heading:['നാളീകേര സമർപ്പണം','Coconut offerings'], body:['ഞായറാഴ്ച ഉച്ചപ്പാട്ടിനു ശേഷം ഭക്തജനങ്ങൾക്ക് നാളീകേരം സമർപ്പിക്കാം. പന്തീരായിരം നാളീകേരമേറ് രാത്രിയിലെ ചടങ്ങുകൾക്കു ശേഷമാണ്.','Devotees can offer coconuts after Sunday’s Uchapattu at noon. The ritual breaking of coconuts follows the evening ceremonies.'],day:6},
  {heading:['പൂമൂടൽ ദർശനം','Poomoodal Darshan'], body:['അഭീഷ്ടസിദ്ധി, ഉദ്ദിഷ്ടകാര്യലബ്ധി, രോഗശമനം, മംഗല്യഭാഗ്യം, വിദ്യാലാഭം എന്നിവയ്ക്കായി പ്രാർത്ഥിക്കുന്നു.','Devotees pray for the fulfilment of wishes, healing, a happy marriage and success in education.']},
  {heading:['പറ നിറയ്ക്കൽ','Para Niraykkal'], body:['ക്ഷേത്രത്തിൽ പറ നിറയ്ക്കാനുള്ള സൗകര്യമുണ്ടാകും.','Arrangements for Para Niraykkal will be available at the temple.']}
];
const highlights = [
  ['ദേവീ മാഹാത്മ്യ പാരായണം · പൂമൂടൽ ദർശനം','Devi Mahatmyam recital · Poomoodal Darshan'],
  ['മൃത്യുഞ്ജയഹോമം · മോഹിനിയാട്ടം','Mrityunjaya Homam · Mohiniyattam'],
  ['സുദർശനഹോമം · പ്രാസാദശുദ്ധിക്രിയകൾ · ഭജന','Sudarshana Homam · Prasada Shuddhi · Bhajan'],
  ['ബിംബശുദ്ധിക്രിയകൾ · തിരുവാതിരകളി','Bimba Shuddhi · Thiruvathirakali'],
  ['ലളിതസഹസ്രനാമ ലക്ഷാർച്ചന','Lalitha Sahasranama Laksharchana'],
  ['ക്ഷീരധാര · സർപ്പബലി','Ksheeradhara · Sarpabali'],
  ['പൂമൂടൽ ദർശനം · പാട്ടും പന്തീരായിരം നാളീകേരമേറും','Poomoodal Darshan · Pattu and Pantheerayiram Nalikerameru']
];
