const words={
 ar:{eyebrow:'استكشف مناخاتي',headline:'نافذتك على الطقس.',intro:'عرض مختصر للطقس الحالي وتوقعات الأيام القادمة. شاهد الفيديو لاستكشاف إمكانيات المشروع الكامل.',watch:'شاهد عرض المشروع الكامل','weather-title':'الطقس الأساسي','city-label':'اسم المدينة','search-button':'ابحث','contact-title':'عن المشروع والتواصل',about:'طوّر عمار البدويهي مناخاتي لاستكشاف الطقس وتحليل بيانات المناخ. تواصل لطلب مراجعة النسخة الكاملة والكود الخاص.',privacy:'المدينة التي تبحث عنها تُرسل إلى Open-Meteo لجلب الطقس. يُحفظ اختيار اللغة فقط في متصفحك.',loading:'جارٍ جلب الطقس…',failed:'تعذّر جلب الطقس. جرّب مرة أخرى.',missing:'لم نعثر على المدينة.',temp:'درجة الحرارة',humidity:'الرطوبة',wind:'الرياح',updated:'توقيت بيانات النموذج',high:'العظمى',low:'الصغرى'},
 en:{eyebrow:'Explore Manakhati',headline:'Your window into the weather.',intro:'A compact demo of current weather and the next few days. Watch the walkthrough to explore the full project.',watch:'Watch the full project walkthrough','weather-title':'Weather demo','city-label':'City name','search-button':'Search','contact-title':'About & contact',about:'Ammar Elbedweihy built Manakhati to explore weather and climate data. Get in touch to request a review of the complete implementation and private source.',privacy:'Your city search is sent to Open-Meteo for weather data. Only your language preference is saved in this browser.',loading:'Loading weather…',failed:'Weather is unavailable. Please try again.',missing:'City not found.',temp:'Temperature',humidity:'Humidity',wind:'Wind',updated:'Model data time',high:'High',low:'Low'}
};
let language='ar',forecast=null,place=null;
try{language=localStorage.getItem('manakhati-lite:language')==='en'?'en':'ar';}catch{}
const $=id=>document.getElementById(id);
function element(tag,text,className){
 const node=document.createElement(tag);
 node.textContent=text;
 if(className)node.className=className;
 return node;
}
function render(){
 document.documentElement.lang=language;
 document.documentElement.dir=language==='ar'?'rtl':'ltr';
 for(const [id,text] of Object.entries(words[language]))if($(id))$(id).textContent=text;
 $('language').textContent=language==='ar'?'English':'العربية';
 $('readings').replaceChildren();$('forecast').replaceChildren();
 if(!forecast)return;
 const copy=words[language],current=forecast.current;
 const title=element('h3',place.name+(place.country?' · '+place.country:''));
 const time=element('p',copy.updated+' · '+current.time.replace('T',' ')+' · '+forecast.timezone);
 const grid=element('div','','reading-grid');
 for(const [label,value] of [[copy.temp,current.temperature_2m+' °C'],[copy.humidity,current.relative_humidity_2m+' %'],[copy.wind,current.wind_speed_10m+' km/h']]){
  const item=element('div',label,'reading');item.append(element('strong',value));grid.append(item);
 }
 $('readings').append(title,time,grid);
 forecast.daily.time.forEach((date,i)=>{
  const day=element('article','','day');
  day.append(element('strong',new Intl.DateTimeFormat(language,{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00Z'))),element('span',copy.high+' '+forecast.daily.temperature_2m_max[i]+'°C'),element('span',copy.low+' '+forecast.daily.temperature_2m_min[i]+'°C'));
  $('forecast').append(day);
 });
}
async function read(url){
 const response=await fetch(url,{signal:AbortSignal.timeout(15000)});
 if(!response.ok)throw new Error('provider');
 return response.json();
}
async function search(event){
 event?.preventDefault();
 const query=$('city').value.trim();if(!query)return;
 $('search-button').disabled=true;$('status').textContent=words[language].loading;
 forecast=null;render();
 try{
  const result=await read('https://geocoding-api.open-meteo.com/v1/search?'+new URLSearchParams({name:query,count:1,language}));
  place=result.results?.[0];
  if(!place){$('status').textContent=words[language].missing;return;}
  forecast=await read('https://api.open-meteo.com/v1/forecast?'+new URLSearchParams({latitude:place.latitude,longitude:place.longitude,timezone:'auto',forecast_days:5,current:'temperature_2m,relative_humidity_2m,wind_speed_10m',daily:'temperature_2m_max,temperature_2m_min'}));
  $('status').textContent='';render();
 }catch{$('status').textContent=words[language].failed;}
 finally{$('search-button').disabled=false;}
}
$('search-form').addEventListener('submit',search);
$('language').addEventListener('click',()=>{
 language=language==='ar'?'en':'ar';
 try{localStorage.setItem('manakhati-lite:language',language);}catch{}
 $('status').textContent='';render();
});
render();
search();
