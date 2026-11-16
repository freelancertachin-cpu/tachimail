
const $=id=>document.getElementById(id);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IC={plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',fb:'<path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>',ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',ai:'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',back:'<path d="M19 12H5M12 19l-7-7 7-7"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2L20 3M16 7l3 3"/>',flag:'<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',free:'<path d="M20 12v8H4v-8M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z"/>',bolt:'<path d="M13 2L3 14h8l-1 8 10-12h-8z"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'};
function icons(r=document){r.querySelectorAll('svg[data-ic]').forEach(s=>{s.setAttribute('viewBox','0 0 24 24');s.innerHTML=IC[s.dataset.ic]});r.querySelectorAll('button[data-ic]').forEach(b=>{b.innerHTML=`<svg class="i" data-ic="${b.dataset.ic}" viewBox="0 0 24 24">${IC[b.dataset.ic]}</svg>`})}
const L={en:{n_home:'Home',n_feat:'Services',n_about:'Developer',n_hist:'Development',n_faq:'FAQ',n_contact:'Contact',n_report:'Report',n_priv:'Privacy Policy',n_terms:'Terms of Use',
h_title:'Your temporary inbox',h_sub:'Use this address to sign up anywhere. Messages and verification codes show up below automatically.',copy:'Copy',search_mail:'Search messages',filter_label:'Filter messages',filter_all:'All messages',filter_unread:'Unread',filter_read:'Read',filter_code:'Contains code',onb_title:'New to TachiMail?',onb_desc:'Copy your address, wait for a message, then open it to find your code.',onb_link:'View the quick guide',no_match:'No messages match your search.',creating:'Creating your address…',inbox:'Inbox',refresh:'Refresh',e_t:'No messages yet',e_b:'Send something to your address. We check for new mail every few seconds.',select:'Select a message to read it here.',code:'Copy code',newmsg:'New message',
how_t:'How it works',how_s:'Five simple steps, no account needed.',s1t:'Copy your address',s1d:'Your inbox is created the moment the page opens. There is nothing to sign up for.',s2t:'Use it to sign up',s2d:'Paste it into any form that asks for an email, so your real address stays private.',s3t:'Wait for the message',s3d:'TachiMail checks for new mail every 8 seconds. Press Refresh to check right now.',s1g:'No account · No password',s2g:'Keeps your real inbox clean',s3g:'Checks automatically',s4t:'Read it, take the code',s4d:'Verification codes and links are found for you. Tap Copy code to take the OTP, or open the link.',s4g:'Codes · Links · OTP Center',s5t:'Finish and clear up',s5d:'Addresses expire on their own. Delete the inbox when you are done, or generate a new address any time.',s5g:'Expires on its own',cta_t:'Have a question?',cta_d:'Read the FAQ or get in touch with the developer.',cta_b:'Go to FAQ',home_safety_t:'A quick safety reminder',home_safety_d:'Temporary inboxes may be accessible to others. Do not use this address for banking, important accounts, private documents or password recovery.',home_safety_link:'Read all safety tips',
f_lead:'Everything you need to keep your real inbox clean.',a_lead:'The person behind TachiMail.',a_role:'Founder & CEO, VintoxBd IT Institute',a_loc:'Dhamrai, Dhaka, Bangladesh',a_bio:'Tachin runs VintoxBd IT Institute, a co-educational online institute for IT and digital skills, with an agency wing that delivers real international client projects. TachiMail is one of the tools he builds under the "Development by TACHIN" name.',a_mt:'Why TachiMail',a_mb:'Most sign-up forms ask for a real email and then fill it with spam. TachiMail gives you a disposable address in one tap, in your own language, without ads or accounts.',
hi_lead:'How TachiMail has grown, version by version.',q_lead:'Quick answers to common questions.',c_lead:'Contact the developer for feedback, partnership or support.',c_t:'Email the developer',c_b:'For feedback, partnership or support, write to us at:',c_n:'To report a spam or abusive message, use the Report page instead.',
r_lead:'Tell us about spam, abuse or a problem with the site.',r_type:'What are you reporting?',r_who:'Sender or address (optional)',r_det:'What happened?',r_send:'Send report',r_note:'This opens your email app with the report ready to send.',
t_spam:'Spam or abusive message',t_bug:'Bug or problem',t_other:'Something else',upd:'Last updated: 7 November 2026',f_tag:'Free temporary email. Development by TACHIN.',f_pages:'Pages',f_help:'Help & legal',
copied:'Address copied',nocopy:'No address yet',codecopied:'Code copied',textcopied:'Message text copied',nothing:'Nothing to copy',newrecv:'New message received',nonew:'No new messages',conn:'Connecting securely…',fail:'No mail service is reachable right now. Check your connection and reload the page.',failT:'Could not create an address',loading:'Loading…',empty:'This message is empty.',loadfail:'Could not load this message. Go back and try again.',nosub:'No subject',from:'From',skip:'Skip',lang:'বাং',thanks:'Fill in the details first',a_lang:'Change language',a_menu:'Open navigation menu',a_back:'Back to inbox',a_rep:'Report this message',a_light:'Switch to light theme',a_dark:'Switch to dark theme',
feat:[['free','Free, no sign-up','No account, no subscription and no limit on how many messages you receive.'],['bolt','Instant inbox','Your address is created automatically and the inbox refreshes every few seconds.'],['key','Smart OTP','Codes and verification links are found in every email, so you can copy or open them with one tap.'],['shield','Safer message view','Message content is shown in a sandbox, so scripts inside an email cannot run.'],['globe','Bangla and English','Switch the language from the top bar at any time.'],['sun','Light and dark mode','Pick the theme that is easier on your eyes. Your choice is remembered.']],
hist:[['v1.0','First release','A simple temporary inbox that creates an address automatically and shows incoming mail.'],['v2.0 · Oct 2026','New identity and design','New TachiMail logo and blue theme, a cleaner interface and a safer way to display emails.'],['v3.0 · Oct 2026','The full website','Multiple pages, splash video, Bangla and English, light and dark mode, and a report option.']],
faq:[["Getting started","What is TachiMail designed for?","TachiMail is a disposable inbox for low-risk sign-ups, downloads, newsletters and one-time verification messages. It is not a private or permanent email account."],["Getting started","Do I need to register or provide my personal email?","No account or personal email is required to create a temporary inbox."],["Getting started","How long does an inbox last?","The page uses an approximately one-hour fallback timer unless the primary provider supplies a different expiry. The countdown marks the end of your TachiMail session; it does not confirm when the provider deletes the mailbox or messages."],["Getting started","Can I choose my own email address?","Not at the moment. Use Generate to create an available address."],["Inbox and delivery","Why has my message not arrived yet?","Check that you copied the address correctly, then refresh the inbox after a short wait. Delivery can be delayed, and some websites block disposable email domains."],["Inbox and delivery","Why does a website reject my TachiMail address?","Some services block temporary email domains. TachiMail cannot override another website’s sign-up rules; use an email account you control if the service requires one."],["Inbox and delivery","Can I keep or recover an expired inbox?","Do not rely on recovery. Once the address expires or the provider removes it, its messages may no longer be available."],["Inbox and delivery","Can I generate another address?","Yes. Generate creates a new inbox. Confirm the prompt first because the current inbox may be replaced and its messages may be lost."],["Privacy and safety","Is my temporary inbox private?","Do not assume it is private. Anyone who learns the address may be able to access its inbox, depending on the mail provider. Never use it for confidential conversations or personal documents."],["Privacy and safety","Can I use TachiMail for banking or password recovery?","No. Use an email account you control for banking, important accounts, password resets, work, school or government services."],["Privacy and safety","Does TachiMail store my emails?","TachiMail displays messages supplied by the connected mail provider. The provider may process or retain data under its own terms. Browser-side session details may also remain until cleared or expired."],["Privacy and safety","Why are remote images blocked in messages?","Remote images can notify their host when a message is opened. They are blocked by default; only load them when you understand that privacy trade-off."],["Privacy and safety","Is it safe to click links or open attachments?","Treat unexpected messages as untrusted. Check the sender and destination carefully, do not download unknown files, and never enter passwords or share verification codes from an unexpected email."],["Providers and troubleshooting","Which mail services can handle my inbox?","The app currently tries NenzMail first and may use mail.tm or GuerrillaMail as fallback services. Availability depends on those external services."],["Providers and troubleshooting","Why did my inbox suddenly stop working?","The address may have expired, or an external provider may be temporarily unavailable. Try refreshing the page or generating a new inbox."],["Providers and troubleshooting","How do I clear TachiMail data from this browser?","Use your browser’s site-data settings to clear data for this website. This clears browser-side information but cannot guarantee deletion of data already handled by an external mail provider."],["Providers and troubleshooting","How can I report abuse or a technical problem?","Use the Report page for abuse-related concerns, or the Contact page for feedback and technical issues. Avoid including passwords, verification codes or private message contents."]],
privacy:[['Overview','TachiMail is a free temporary email tool. This policy explains what happens to your information when you use it.'],['What we collect','TachiMail has no accounts and no server of its own that stores your data. We do not run analytics or advertising trackers. Finding codes and links in your emails happens in your browser, and message text is never sent to an AI service.'],['Mail services','Your temporary address and its messages are provided by NenzMail (api.nenzmail.com), with mail.tm and GuerrillaMail as fallback services. Your browser communicates with the selected provider directly; that provider receives the technical requests and mailbox data needed to provide the inbox. TachiMail sets its active inbox session to expire after approximately one hour, but provider-side retention and deletion timing may differ. Each provider’s own terms and privacy practices apply.'],['Data stored in your browser','Your current address and its expiry time (and, for the backup services, a session token) are kept in your browser storage so the inbox is still there if you reload, along with your language, theme and code-hiding choices. Message content and detected codes are not saved there. Clearing your browser data removes them.'],['Third-party resources','The site loads fonts from Google Fonts, which may receive your IP address as part of serving the files. Images inside emails are blocked until you choose to load them; loading them lets the sender see that you opened the message.'],['Your choices','Do not use a temporary address for sensitive accounts. You can clear your browser data at any time. To ask a question about this policy, use the Contact page.']],
terms:[['Acceptance','By using TachiMail you agree to these terms. If you do not agree, please do not use the service.'],['Permitted use','TachiMail is for receiving sign-up emails and one-time codes for personal use. You are responsible for how you use your address.'],['Prohibited use','Do not use TachiMail for fraud, harassment, spam, illegal activity, or to bypass rules of other services in a way that harms them or others.'],['No guarantee','The service is provided as is. Inboxes are temporary and messages can disappear at any time. Do not rely on TachiMail for anything you need to recover later.'],['Reporting abuse','If you see abuse, report it on the Report page. We may remove access to the site for misuse.'],['Third-party providers','Inbox creation and message delivery depend on external mail providers. Their availability, usage rules, privacy practices and retention periods are controlled by those providers. You must follow their terms as well as these TachiMail terms.'],['Changes','We may update these terms and this page will show the latest date. Continuing to use the site means you accept the update.']]},
bn:{n_home:'হোম',n_feat:'সার্ভিস',n_about:'ডেভেলপার',n_hist:'ডেভেলপমেন্ট',n_faq:'প্রশ্নোত্তর',n_contact:'যোগাযোগ',n_report:'রিপোর্ট',n_priv:'প্রাইভেসি পলিসি',n_terms:'ব্যবহারের শর্তাবলি',
h_title:'আপনার অস্থায়ী ইনবক্স',h_sub:'যেকোনো জায়গায় সাইন আপ করতে এই ঠিকানা ব্যবহার করুন। মেসেজ ও ভেরিফিকেশন কোড নিচে নিজে থেকেই চলে আসবে।',copy:'কপি',search_mail:'মেসেজ খুঁজুন',filter_label:'মেসেজ ফিল্টার করুন',filter_all:'সব মেসেজ',filter_unread:'অপঠিত',filter_read:'পঠিত',filter_code:'কোড আছে',onb_title:'TachiMail-এ নতুন?',onb_desc:'ঠিকানা কপি করুন, মেসেজের অপেক্ষা করুন, তারপর খুলে কোড খুঁজে নিন।',onb_link:'দ্রুত গাইড দেখুন',no_match:'আপনার খোঁজার সাথে কোনো মেসেজ মেলেনি।',creating:'আপনার ঠিকানা তৈরি হচ্ছে…',inbox:'ইনবক্স',refresh:'রিফ্রেশ',e_t:'এখনো কোনো মেসেজ নেই',e_b:'আপনার ঠিকানায় কিছু পাঠান। আমরা কয়েক সেকেন্ড পরপর নতুন মেইল দেখি।',select:'পড়তে একটি মেসেজ বেছে নিন।',code:'কোড কপি',newmsg:'নতুন মেসেজ',
how_t:'কীভাবে কাজ করে',how_s:'পাঁচটি সহজ ধাপ, অ্যাকাউন্ট লাগে না।',s1t:'ঠিকানা কপি করুন',s1d:'পেজ খোলার সাথে সাথেই আপনার ইনবক্স তৈরি হয়ে যায়। আলাদা করে কিছুতে সাইন আপ করতে হয় না।',s2t:'সাইন আপে ব্যবহার করুন',s2d:'যেখানে ইমেইল চায় সেখানে পেস্ট করুন, আপনার আসল ঠিকানা গোপন থাকবে।',s3t:'মেসেজের অপেক্ষা করুন',s3d:'TachiMail প্রতি ৮ সেকেন্ডে নতুন মেইল দেখে। এখনই দেখতে Refresh চাপুন।',s1g:'অ্যাকাউন্ট নয় · পাসওয়ার্ড নয়',s2g:'আসল ইনবক্স পরিষ্কার থাকে',s3g:'নিজে থেকেই দেখে',s4t:'পড়ুন, কোড নিন',s4d:'ভেরিফিকেশন কোড ও লিংক আপনার জন্য খুঁজে দেওয়া হয়। OTP নিতে কোড কপি চাপুন, অথবা লিংক খুলুন।',s4g:'কোড · লিংক · OTP সেন্টার',s5t:'শেষ করুন, গুছিয়ে নিন',s5d:'ঠিকানার মেয়াদ নিজে থেকেই শেষ হয়। কাজ শেষে ইনবক্স মুছে দিন, অথবা যেকোনো সময় নতুন ঠিকানা নিন।',s5g:'মেয়াদ নিজে থেকে শেষ হয়',cta_t:'কোনো প্রশ্ন আছে?',cta_d:'প্রশ্নোত্তর পড়ুন অথবা ডেভেলপারের সাথে যোগাযোগ করুন।',cta_b:'প্রশ্নোত্তর দেখুন',home_safety_t:'নিরাপত্তার ছোট্ট পরামর্শ',home_safety_d:'অস্থায়ী ইনবক্স অন্যেরাও দেখতে পারে। ব্যাংকিং, গুরুত্বপূর্ণ অ্যাকাউন্ট, ব্যক্তিগত নথি বা পাসওয়ার্ড রিকভারির জন্য এই ঠিকানা ব্যবহার করবেন না।',home_safety_link:'সব নিরাপত্তা পরামর্শ পড়ুন',
f_lead:'আপনার আসল ইনবক্স পরিষ্কার রাখতে যা যা দরকার।',a_lead:'TachiMail-এর পেছনের মানুষ।',a_role:'প্রতিষ্ঠাতা ও সিইও, VintoxBd IT Institute',a_loc:'ধামরাই, ঢাকা, বাংলাদেশ',a_bio:'তাচিন VintoxBd IT Institute চালান। এটি আইটি ও ডিজিটাল স্কিলের একটি কো-এডুকেশনাল অনলাইন প্রতিষ্ঠান, যার এজেন্সি উইং আন্তর্জাতিক ক্লায়েন্টের আসল প্রজেক্ট করে। TachiMail তাঁর "Development by TACHIN" নামে তৈরি টুলগুলোর একটি।',a_mt:'কেন TachiMail',a_mb:'বেশিরভাগ সাইন আপ ফর্ম আসল ইমেইল চায়, তারপর সেটা স্প্যামে ভরে দেয়। TachiMail এক ট্যাপে একটি অস্থায়ী ঠিকানা দেয়, নিজের ভাষায়, বিজ্ঞাপন ও অ্যাকাউন্ট ছাড়া।',
hi_lead:'TachiMail ভার্সন ধরে ধরে কীভাবে বড় হয়েছে।',q_lead:'সাধারণ প্রশ্নের দ্রুত উত্তর।',c_lead:'মতামত, পার্টনারশিপ বা সাপোর্টের জন্য ডেভেলপারের সাথে যোগাযোগ করুন।',c_t:'ডেভেলপারকে ইমেইল করুন',c_b:'মতামত, পার্টনারশিপ বা সাপোর্টের জন্য লিখুন:',c_n:'স্প্যাম বা আপত্তিকর মেসেজ জানাতে রিপোর্ট পেজ ব্যবহার করুন।',
r_lead:'স্প্যাম, অপব্যবহার বা সাইটের কোনো সমস্যার কথা জানান।',r_type:'কী রিপোর্ট করছেন?',r_who:'সেন্ডার বা ঠিকানা (ঐচ্ছিক)',r_det:'কী হয়েছে?',r_send:'রিপোর্ট পাঠান',r_note:'এতে আপনার ইমেইল অ্যাপ খুলে রিপোর্টটি পাঠানোর জন্য তৈরি অবস্থায় আসবে।',
t_spam:'স্প্যাম বা আপত্তিকর মেসেজ',t_bug:'বাগ বা সমস্যা',t_other:'অন্য কিছু',upd:'সর্বশেষ আপডেট: ৭ নভেম্বর ২০২৬',f_tag:'ফ্রি অস্থায়ী ইমেইল। Development by TACHIN।',f_pages:'পেজ',f_help:'সাহায্য ও আইনি',
copied:'ঠিকানা কপি হয়েছে',nocopy:'এখনো ঠিকানা নেই',codecopied:'কোড কপি হয়েছে',textcopied:'মেসেজের লেখা কপি হয়েছে',nothing:'কপি করার কিছু নেই',newrecv:'নতুন মেসেজ এসেছে',nonew:'নতুন কোনো মেসেজ নেই',conn:'নিরাপদে সংযোগ হচ্ছে…',fail:'এই মুহূর্তে কোনো মেইল সার্ভিসে পৌঁছানো যাচ্ছে না। ইন্টারনেট দেখে পেজটি রিলোড করুন।',failT:'ঠিকানা তৈরি করা যায়নি',loading:'লোড হচ্ছে…',empty:'এই মেসেজটি খালি।',loadfail:'মেসেজটি লোড করা যায়নি। ফিরে গিয়ে আবার চেষ্টা করুন।',nosub:'বিষয় নেই',from:'প্রেরক',skip:'স্কিপ',lang:'EN',thanks:'আগে বিবরণ লিখুন',a_lang:'ভাষা পরিবর্তন',a_menu:'নেভিগেশন মেনু খুলুন',a_back:'ইনবক্সে ফিরে যান',a_rep:'মেসেজ রিপোর্ট করুন',a_light:'লাইট থিম চালু করুন',a_dark:'ডার্ক থিম চালু করুন',
feat:[['free','ফ্রি, সাইন আপ ছাড়া','অ্যাকাউন্ট, সাবস্ক্রিপশন বা মেসেজ সংখ্যার কোনো সীমা নেই।'],['bolt','তাৎক্ষণিক ইনবক্স','ঠিকানা নিজে থেকেই তৈরি হয় এবং ইনবক্স কয়েক সেকেন্ড পরপর রিফ্রেশ হয়।'],['key','স্মার্ট OTP','প্রতিটি ইমেইল থেকে কোড ও ভেরিফিকেশন লিংক খুঁজে নেওয়া হয়, এক ট্যাপেই কপি বা খোলা যায়।'],['shield','নিরাপদ মেসেজ ভিউ','মেসেজ স্যান্ডবক্সে দেখানো হয়, তাই ইমেইলের ভেতরের স্ক্রিপ্ট চলতে পারে না।'],['globe','বাংলা ও ইংরেজি','উপরের বার থেকে যেকোনো সময় ভাষা বদলান।'],['sun','লাইট ও ডার্ক মোড','চোখের জন্য আরামদায়ক থিম বেছে নিন। আপনার পছন্দ মনে রাখা হয়।']],
hist:[['v1.0','প্রথম রিলিজ','একটি সাধারণ অস্থায়ী ইনবক্স, যা নিজে ঠিকানা বানায় এবং আসা মেইল দেখায়।'],['v2.0 · অক্টোবর ২০২৬','নতুন পরিচয় ও ডিজাইন','নতুন TachiMail লোগো ও নীল থিম, পরিষ্কার ইন্টারফেস এবং ইমেইল দেখানোর আরও নিরাপদ উপায়।'],['v3.0 · অক্টোবর ২০২৬','পূর্ণাঙ্গ ওয়েবসাইট','অনেকগুলো পেজ, স্প্ল্যাশ ভিডিও, বাংলা ও ইংরেজি, লাইট ও ডার্ক মোড এবং রিপোর্ট অপশন।']],
faq:[["শুরু করুন","TachiMail কী কাজে ব্যবহার করার জন্য তৈরি?","স্বল্প-ঝুঁকির সাইন-আপ, ডাউনলোড, নিউজলেটার এবং একবারের ভেরিফিকেশন মেসেজের জন্য এটি একটি অস্থায়ী ইনবক্স। এটি ব্যক্তিগত বা স্থায়ী ইমেইল অ্যাকাউন্ট নয়।"],["শুরু করুন","রেজিস্ট্রেশন বা ব্যক্তিগত ইমেইল দিতে হবে?","না। অস্থায়ী ইনবক্স তৈরি করতে অ্যাকাউন্ট বা ব্যক্তিগত ইমেইল লাগে না।"],["শুরু করুন","একটি ইনবক্স কতক্ষণ থাকে?","প্রধান প্রোভাইডার আলাদা মেয়াদ না দিলে পেজটি প্রায় এক ঘণ্টার বিকল্প টাইমার ব্যবহার করে। কাউন্টডাউন শেষ হলে TachiMail সেশন বন্ধ করে; প্রোভাইডার কখন মেইলবক্স বা মেসেজ মুছবে, তা এই টাইমার নিশ্চিত করে না।"],["শুরু করুন","নিজের পছন্দমতো ইমেইল ঠিকানা নিতে পারব?","এখনো নয়। Generate চাপলে ব্যবহারযোগ্য একটি ঠিকানা তৈরি হবে।"],["ইনবক্স ও মেইল ডেলিভারি","মেসেজ এখনো আসেনি কেন?","ঠিকানাটি ঠিকভাবে কপি হয়েছে কি না দেখুন, কিছুক্ষণ অপেক্ষা করে ইনবক্স Refresh করুন। মেইল আসতে দেরি হতে পারে এবং কিছু ওয়েবসাইট অস্থায়ী ইমেইল ডোমেইন ব্লক করে।"],["ইনবক্স ও মেইল ডেলিভারি","কোনো ওয়েবসাইট TachiMail ঠিকানা গ্রহণ করছে না কেন?","কিছু সেবা অস্থায়ী ইমেইল ডোমেইন ব্লক করে। TachiMail অন্য ওয়েবসাইটের সাইন-আপ নিয়ম বদলাতে পারে না; সেবাটি প্রয়োজন হলে নিজের নিয়ন্ত্রণে থাকা ইমেইল ব্যবহার করুন।"],["ইনবক্স ও মেইল ডেলিভারি","মেয়াদ শেষ হওয়া ইনবক্স রেখে দিতে বা ফেরত পেতে পারব?","ফেরত পাওয়ার ওপর নির্ভর করবেন না। ঠিকানার মেয়াদ শেষ হলে বা প্রোভাইডার সেটি সরিয়ে দিলে মেসেজ আর পাওয়া নাও যেতে পারে।"],["ইনবক্স ও মেইল ডেলিভারি","নতুন ঠিকানা তৈরি করা যাবে?","হ্যাঁ। Generate নতুন ইনবক্স তৈরি করে। আগে নিশ্চিতকরণটি পড়ুন, কারণ বর্তমান ইনবক্স বদলে যেতে পারে এবং পুরোনো মেসেজ হারাতে পারেন।"],["গোপনীয়তা ও নিরাপত্তা","আমার অস্থায়ী ইনবক্স কি ব্যক্তিগত?","এটিকে ব্যক্তিগত ধরে নেবেন না। ঠিকানা জানা থাকলে মেইল প্রোভাইডারের নিয়ম অনুযায়ী অন্য কেউ ইনবক্সে প্রবেশ করতে পারে। গোপন কথোপকথন বা ব্যক্তিগত নথির জন্য এটি ব্যবহার করবেন না।"],["গোপনীয়তা ও নিরাপত্তা","ব্যাংকিং বা পাসওয়ার্ড রিকভারির জন্য ব্যবহার করা যাবে?","না। ব্যাংকিং, গুরুত্বপূর্ণ অ্যাকাউন্ট, পাসওয়ার্ড রিসেট, কাজ, পড়াশোনা বা সরকারি সেবার জন্য নিজের নিয়ন্ত্রণে থাকা ইমেইল ব্যবহার করুন।"],["গোপনীয়তা ও নিরাপত্তা","TachiMail কি আমার ইমেইল সংরক্ষণ করে?","TachiMail সংযুক্ত মেইল প্রোভাইডারের দেওয়া মেসেজ দেখায়। প্রোভাইডার তাদের নিজস্ব শর্ত অনুযায়ী ডেটা প্রসেস বা সংরক্ষণ করতে পারে। ব্রাউজারে সেশনের কিছু তথ্য মেয়াদ শেষ হওয়া বা মুছে ফেলা পর্যন্ত থাকতে পারে।"],["গোপনীয়তা ও নিরাপত্তা","মেসেজের বাইরের ছবি ডিফল্টভাবে বন্ধ থাকে কেন?","দূরবর্তী ছবি লোড হলে ছবির সার্ভার জানতে পারে যে মেসেজটি খোলা হয়েছে। তাই ডিফল্টভাবে ছবি বন্ধ থাকে; গোপনীয়তার এই বিষয়টি বুঝে তবেই চালু করুন।"],["গোপনীয়তা ও নিরাপত্তা","ইমেইলের লিংক বা অ্যাটাচমেন্ট খোলা কি নিরাপদ?","অপ্রত্যাশিত মেসেজকে অবিশ্বস্ত ধরে নিন। প্রেরক ও লিংকের ঠিকানা যাচাই করুন, অচেনা ফাইল ডাউনলোড করবেন না এবং অপ্রত্যাশিত ইমেইল থেকে পাওয়া পাসওয়ার্ড বা ভেরিফিকেশন কোড কাউকে দেবেন না।"],["প্রোভাইডার ও সমস্যা সমাধান","কোন মেইল সেবা ইনবক্স পরিচালনা করে?","অ্যাপটি প্রথমে NenzMail ব্যবহার করার চেষ্টা করে এবং প্রয়োজনে mail.tm বা GuerrillaMail ব্যাকআপ হিসেবে ব্যবহার করতে পারে। এগুলোর প্রাপ্যতা বাইরের সেবাগুলোর ওপর নির্ভরশীল।"],["প্রোভাইডার ও সমস্যা সমাধান","ইনবক্স হঠাৎ কাজ করা বন্ধ করল কেন?","ঠিকানার মেয়াদ শেষ হতে পারে অথবা বাইরের প্রোভাইডার সাময়িকভাবে বন্ধ থাকতে পারে। পেজ Refresh করুন অথবা নতুন ইনবক্স তৈরি করুন।"],["প্রোভাইডার ও সমস্যা সমাধান","এই ব্রাউজার থেকে TachiMail-এর ডেটা কীভাবে মুছব?","ব্রাউজারের site-data সেটিংস থেকে এই ওয়েবসাইটের ডেটা মুছুন। এতে ব্রাউজারে থাকা তথ্য মুছবে, তবে বাইরের মেইল প্রোভাইডারের কাছে থাকা ডেটা মুছে যাওয়ার নিশ্চয়তা নেই।"],["প্রোভাইডার ও সমস্যা সমাধান","অপব্যবহার বা প্রযুক্তিগত সমস্যা কীভাবে জানাব?","অপব্যবহার-সংক্রান্ত বিষয়ে Report পেজ এবং মতামত বা প্রযুক্তিগত সমস্যার জন্য Contact পেজ ব্যবহার করুন। পাসওয়ার্ড, ভেরিফিকেশন কোড বা ব্যক্তিগত মেসেজের বিষয়বস্তু পাঠাবেন না।"]],
privacy:[['সারসংক্ষেপ','TachiMail একটি ফ্রি অস্থায়ী ইমেইল টুল। এটি ব্যবহার করলে আপনার তথ্যের কী হয়, এই পলিসিতে তা বলা আছে।'],['আমরা কী সংগ্রহ করি','TachiMail-এ কোনো অ্যাকাউন্ট নেই এবং আপনার ডেটা জমা রাখার মতো নিজস্ব সার্ভারও নেই। আমরা অ্যানালিটিক্স বা বিজ্ঞাপনের ট্র্যাকার চালাই না। ইমেইল থেকে কোড ও লিংক খুঁজে নেওয়ার কাজ আপনার ব্রাউজারেই হয়, মেসেজের লেখা কোনো এআই সার্ভিসে পাঠানো হয় না।'],['মেইল সার্ভিস','আপনার অস্থায়ী ঠিকানা ও মেসেজ দেয় NenzMail (api.nenzmail.com); বিকল্প হিসেবে mail.tm ও GuerrillaMail ব্যবহার হতে পারে। আপনার ব্রাউজার সরাসরি নির্বাচিত প্রোভাইডারের সঙ্গে যোগাযোগ করে; ইনবক্স চালাতে প্রয়োজনীয় প্রযুক্তিগত অনুরোধ ও মেইলবক্সের তথ্য সেই প্রোভাইডার পায়। TachiMail-এর সক্রিয় ইনবক্স সেশন আনুমানিক এক ঘণ্টা পর শেষ হয়, তবে প্রোভাইডারের নিজস্ব ডেটা সংরক্ষণ ও মুছে ফেলার সময় আলাদা হতে পারে। প্রতিটি প্রোভাইডারের নিজস্ব শর্ত ও প্রাইভেসি নীতি প্রযোজ্য।'],['ব্রাউজারে জমা থাকা ডেটা','ফিরে এলে যেন ইনবক্স পান, সেজন্য আপনার বর্তমান ঠিকানা ও তার মেয়াদ (এবং ব্যাকআপ সার্ভিসের ক্ষেত্রে একটি সেশন টোকেন), সাথে ভাষা, থিম ও কোড লুকানোর পছন্দ ব্রাউজারের স্টোরেজে থাকে। মেসেজের লেখা ও পাওয়া কোড সেখানে জমা থাকে না। ব্রাউজারের ডেটা মুছলে এগুলো চলে যায়।'],['তৃতীয় পক্ষের রিসোর্স','সাইটটি Google Fonts থেকে ফন্ট লোড করে, ফাইল পাঠানোর সময় তারা আপনার IP অ্যাড্রেস পেতে পারে। ইমেইলের ভেতরের ছবি আপনি না চাওয়া পর্যন্ত ব্লক থাকে; ছবি লোড করলে প্রেরক বুঝতে পারে আপনি মেসেজটি খুলেছেন।'],['আপনার করণীয়','সংবেদনশীল অ্যাকাউন্টে অস্থায়ী ঠিকানা ব্যবহার করবেন না। ইচ্ছা হলে যেকোনো সময় ব্রাউজারের ডেটা মুছতে পারেন। এই পলিসি নিয়ে প্রশ্ন থাকলে যোগাযোগ পেজ ব্যবহার করুন।']],
terms:[['সম্মতি','TachiMail ব্যবহার করলে আপনি এই শর্তে সম্মত হচ্ছেন। সম্মত না হলে সার্ভিসটি ব্যবহার করবেন না।'],['অনুমোদিত ব্যবহার','TachiMail ব্যক্তিগত ব্যবহারে সাইন আপের ইমেইল ও ওয়ান-টাইম কোড পাওয়ার জন্য। ঠিকানা আপনি কীভাবে ব্যবহার করছেন, তার দায় আপনার।'],['নিষিদ্ধ ব্যবহার','প্রতারণা, হয়রানি, স্প্যাম, বেআইনি কাজ, বা অন্য সার্ভিসের নিয়ম এমনভাবে ফাঁকি দিতে TachiMail ব্যবহার করবেন না যাতে অন্যের ক্ষতি হয়।'],['কোনো নিশ্চয়তা নেই','সার্ভিসটি যেমন আছে তেমন দেওয়া হয়। ইনবক্স অস্থায়ী, মেসেজ যেকোনো সময় মুছে যেতে পারে। পরে উদ্ধার করতে হবে এমন কিছুর জন্য TachiMail-এর ওপর নির্ভর করবেন না।'],['অপব্যবহার জানানো','অপব্যবহার দেখলে রিপোর্ট পেজে জানান। অপব্যবহারে সাইটে প্রবেশ বন্ধ করা হতে পারে।'],['তৃতীয় পক্ষের প্রোভাইডার','ইনবক্স তৈরি ও মেসেজ পৌঁছানো বাইরের মেইল প্রোভাইডারের ওপর নির্ভর করে। তাদের সেবা চালু থাকা, ব্যবহারের নিয়ম, প্রাইভেসি নীতি ও ডেটা সংরক্ষণের সময় তারা নিজেরা নিয়ন্ত্রণ করে। TachiMail-এর শর্তের পাশাপাশি সংশ্লিষ্ট প্রোভাইডারের শর্তও মেনে চলতে হবে।'],['পরিবর্তন','আমরা শর্ত বদলাতে পারি, এই পেজে সর্বশেষ তারিখ দেখানো হবে। সাইট ব্যবহার চালিয়ে গেলে আপনি পরিবর্তন মেনে নিচ্ছেন।']]}};


Object.assign(L.en,{rv_kicker:'Community voices',rv_home_title:'Real feedback, shared with care.',rv_home_desc:'A quick look at how people experience TachiMail. These sample cards show the planned design; verified user reviews will replace them when collected with permission.',rv_sample_notice:'Illustrative sample reviews — not verified testimonials',rv_sample:'Sample profile',rv_prev:'Previous reviews',rv_next:'Next reviews'});
Object.assign(L.bn,{rv_kicker:'ব্যবহারকারীদের অভিজ্ঞতা',rv_home_title:'অভিজ্ঞতার কথা, সবার সঙ্গে।',rv_home_desc:'TachiMail ব্যবহার করার অভিজ্ঞতা কেমন হতে পারে, তার একটি নমুনা। এগুলো ডিজাইনের Sample Card; অনুমতি নিয়ে যাচাইকৃত রিভিউ সংগ্রহ হলে সেগুলো দিয়ে প্রতিস্থাপন করা হবে।',rv_sample_notice:'নমুনা রিভিউ — যাচাইকৃত গ্রাহক মতামত নয়',rv_sample:'নমুনা প্রোফাইল',rv_prev:'আগের রিভিউ',rv_next:'পরের রিভিউ'});

/* ===== v4 redesign strings (override earlier rv_* keys; everything user-visible goes through t()) ===== */
Object.assign(L.en,{
 hx_eyebrow:'Temporary email',hx_title:'A temporary inbox. A little more control.',hx_how:'See how it works',gen_label:'Your temporary address',hd_cta:'Create email',
 tr1:'Address created automatically',tr2:'Temporary inbox, about one hour',tr3:'Read messages in one place',tr4:'No account needed',
 how_k:'How it works',
 why_k:'Why TachiMail',why_t:'Made for the one-time sign-up.',why_s:'A short-lived inbox that keeps your real address out of forms you will not come back to.',
 wf_t:'Codes found for you',wf_d:'TachiMail looks through each message for verification codes and links, so you can copy or open them in one tap instead of scrolling through the email.',wf_c1:'Codes',wf_c2:'Verification links',wf_c3:'Expiry time',wf_c4:'Sending service',
 w1t:'Search your inbox',w1d:'Search by keyword, or show only the messages that contain a code.',
 rv_kicker:'Reviews',rv_home_title:'What users say',rv_sample_notice:'These are sample reviews that show the planned layout. They are not real customers. Real reviews will replace them once users share them and agree to publish.',rv_sample:'Sample review',rv_prev:'Previous reviews',rv_next:'Next reviews',rv_pages:'Review pages',rv_page:'Review page {n}',
 pv_k:'Privacy and safety',pv_t:'Clear about what it does.',pv_s:'A short summary. The full Privacy Policy has the details.',pv_l1:'Read the Privacy Policy',
 pv1t:'Short-lived inbox',pv1d:'The session timer is about one hour unless the provider supplies another expiry. Timer end does not confirm provider-side deletion.',
 pv2t:'Remote images blocked',pv2d:'Images inside emails stay blocked until you choose to load them.',
 pv3t:'Sandboxed viewing',pv3d:'Message content opens in an isolated frame with a strict content policy.',
 pv4t:'Outside mail providers',pv4d:'Mail is handled by third-party providers, not by a TachiMail mailbox database. What they store depends on their own policies.',
 fp_k:'FAQ',fp_t:'Quick answers',fp_s:'The questions people ask most. Every topic is in the full FAQ.',fp_all:'See all questions',
 fc_t:'Ready when you are.',fc_d:'Get a temporary address and keep your real inbox clear.',fc_b:'Create temporary email',
 priv_onpage:'On this page',faq_ph:'Search questions or keywords…',faq_aria:'Search FAQ',faq_none:'No matching questions found.',faq_count:'{n} questions',
 ago_now:'now',ago_m:'m',ago_h:'h',msg_from:'{s} from {f}'
});
Object.assign(L.bn,{
 hx_eyebrow:'অস্থায়ী ইমেইল',hx_title:'অস্থায়ী ইমেইল, আপনার ইনবক্সে আরও নিয়ন্ত্রণ।',hx_how:'কীভাবে কাজ করে দেখুন',gen_label:'আপনার অস্থায়ী ঠিকানা',hd_cta:'ইমেইল তৈরি করুন',
 tr1:'ঠিকানা নিজে থেকেই তৈরি হয়',tr2:'অস্থায়ী ইনবক্স, প্রায় এক ঘণ্টা',tr3:'মেসেজ এক জায়গাতেই পড়ুন',tr4:'অ্যাকাউন্ট লাগে না',
 how_k:'কীভাবে কাজ করে',
 why_k:'কেন TachiMail',why_t:'একবারের সাইন-আপের জন্য তৈরি।',why_s:'যে ফর্মে আর ফিরবেন না, সেখানে আসল ঠিকানা না দিয়ে একটি স্বল্পস্থায়ী ইনবক্স ব্যবহার করুন।',
 wf_t:'কোড খুঁজে দেয় নিজে থেকেই',wf_d:'প্রতিটি মেসেজে ভেরিফিকেশন কোড ও লিংক খুঁজে নেয়। তাই পুরো ইমেইল ঘেঁটে না দেখে এক ট্যাপে কপি বা খুলতে পারবেন।',wf_c1:'কোড',wf_c2:'ভেরিফিকেশন লিংক',wf_c3:'মেয়াদ',wf_c4:'পাঠানো সার্ভিস',
 w1t:'ইনবক্সে খুঁজুন',w1d:'শব্দ দিয়ে খুঁজুন, অথবা শুধু কোডসহ মেসেজগুলো দেখুন।',
 rv_kicker:'রিভিউ',rv_home_title:'ব্যবহারকারীরা কী বলছেন',rv_sample_notice:'এগুলো নমুনা রিভিউ, যা পরিকল্পিত ডিজাইন দেখানোর জন্য। এরা আসল গ্রাহক নন। ব্যবহারকারীরা রিভিউ দিয়ে প্রকাশের অনুমতি দিলে আসল রিভিউ এগুলোর জায়গা নেবে।',rv_sample:'নমুনা রিভিউ',rv_prev:'আগের রিভিউ',rv_next:'পরের রিভিউ',rv_pages:'রিভিউ পেজ',rv_page:'রিভিউ পেজ {n}',
 pv_k:'গোপনীয়তা ও নিরাপত্তা',pv_t:'কী করে, তা পরিষ্কারভাবে বলা আছে।',pv_s:'সংক্ষিপ্ত সারাংশ। বিস্তারিত গোপনীয়তা নীতিতে আছে।',pv_l1:'গোপনীয়তা নীতি পড়ুন',
 pv1t:'স্বল্পস্থায়ী ইনবক্স',pv1d:'প্রোভাইডার আলাদা মেয়াদ না দিলে সেশন টাইমার প্রায় এক ঘণ্টা। টাইমার শেষ হওয়া মানেই প্রোভাইডারের সার্ভার থেকে মেইল মুছে যাওয়া নয়।',
 pv2t:'দূরবর্তী ছবি ব্লক থাকে',pv2d:'ইমেইলের ভেতরের ছবি আপনি লোড করতে না চাওয়া পর্যন্ত ব্লক থাকে।',
 pv3t:'স্যান্ডবক্সে দেখা',pv3d:'মেসেজ আলাদা ফ্রেমে, কঠোর কনটেন্ট নীতির আওতায় খোলে।',
 pv4t:'বাইরের মেইল প্রোভাইডার',pv4d:'মেইল তৃতীয় পক্ষের প্রোভাইডার সামলায়, TachiMail-এর কোনো মেইলবক্স ডেটাবেস নেই। তারা কী রাখে, তা তাদের নিজেদের নীতির ওপর নির্ভর করে।',
 fp_k:'প্রশ্নোত্তর',fp_t:'দ্রুত উত্তর',fp_s:'মানুষ সবচেয়ে বেশি যেসব প্রশ্ন করেন। সব বিষয় পুরো প্রশ্নোত্তর পেজে আছে।',fp_all:'সব প্রশ্ন দেখুন',
 fc_t:'আপনি তৈরি হলেই শুরু।',fc_d:'একটি অস্থায়ী ঠিকানা নিন, আসল ইনবক্স গোছানো রাখুন।',fc_b:'অস্থায়ী ইমেইল তৈরি করুন',
 priv_onpage:'এই পেজে যা আছে',faq_ph:'প্রশ্ন বা শব্দ লিখে খুঁজুন…',faq_aria:'প্রশ্নোত্তর খুঁজুন',faq_none:'এই শব্দের সঙ্গে মেলে এমন প্রশ্ন পাওয়া যায়নি।',faq_count:'{n}টি প্রশ্ন',
 ago_now:'এখন',ago_m:'মি.',ago_h:'ঘ.',msg_from:'{f} থেকে: {s}'
});
/* ===== v4.2 footer strings ===== */
Object.assign(L.en,{
 f_help:'Help',ft_mission_k:'Our mission',ft_mission:'To keep your real inbox clean with a free, simple and honest temporary email.',
 ft_contact:'Get in touch',ft_loc_l:'Location',ft_loc:'Kumrail, Islampur, Dhamrai, Dhaka',ft_call_l:'Call us',
 ft_loc_a:'Open our location in Google Maps',ft_call_a:'Call either official phone number',ft_wa_a:'Chat on WhatsApp',
 ft_fb_o:'Facebook official page',ft_fb_d:'Facebook developer page',ft_ig:'Instagram',ft_top:'Back to top'
});
Object.assign(L.bn,{
 f_help:'সাহায্য',ft_mission_k:'আমাদের লক্ষ্য',ft_mission:'একটি ফ্রি, সহজ ও সৎ অস্থায়ী ইমেইল দিয়ে আপনার আসল ইনবক্স পরিষ্কার রাখা।',
 ft_contact:'যোগাযোগ করুন',ft_loc_l:'ঠিকানা',ft_loc:'কুমরাইল, ইসলামপুর, ধামরাই, ঢাকা',ft_call_l:'কল করুন',
 ft_loc_a:'গুগল ম্যাপে আমাদের লোকেশন খুলুন',ft_call_a:'দুটি অফিসিয়াল নম্বরের যেকোনো একটিতে কল করুন',ft_wa_a:'WhatsApp-এ মেসেজ করুন',
 ft_fb_o:'ফেসবুক অফিসিয়াল পেজ',ft_fb_d:'ফেসবুক ডেভেলপার পেজ',ft_ig:'ইনস্টাগ্রাম',ft_top:'উপরে যান'
});
/* ===== v4.1 icon family: split into animatable parts + new matching icons (same 24px / 2px-stroke grid) ===== */
Object.assign(IC,{
 trash:'<g class="ic-lid"><path d="M3 6h18M8 6V4h8v2"/></g><path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path class="ic-flap" d="M3 7l9 6 9-6"/>',
 shield:'<path class="ic-draw" pathLength="1" d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path class="ic-draw ic-tick" pathLength="1" d="M9 12l2 2 4-4"/>',
 menu:'<path class="mn1" d="M4 7h16"/><path class="mn2" d="M4 12h16"/><path class="mn3" d="M4 17h16"/>',
 key:'<g class="ic-key"><circle cx="8" cy="15" r="4"/><path d="M10.8 12.2L20 3M16 7l3 3"/></g>',
 search:'<circle class="ic-lens" cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
 chev:'<path d="M6 9l6 6 6-6"/>',
 arrowl:'<path d="M19 12H5M11 18l-6-6 6-6"/>',
 arrowr:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 check:'<path class="ic-draw" pathLength="1" d="M5 13l4 4L19 7"/>',
 alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5M12 16.2v.1"/>'
});
Object.assign(IC,{
 pin:'<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 whatsapp:'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"/><path d="M9.2 8.8c.2 2.3 2.7 4.8 5 5.1l1.2-1.2-1.9-1-.8.7c-.9-.4-1.7-1.2-2.1-2.1l.7-.8-1-1.9z"/>',
 up:'<path d="M12 19V5M5 12l7-7 7 7"/>'
});

/* ===== v5.0 strings ===== */
Object.assign(L.en,{
 set_t:'Settings',set_close:'Close',set_alerts:'New-mail alerts',set_codes:'Codes',set_kb:'Keyboard',set_dev:'This device',
 al_title:'Show count in tab title',al_sound:'Play a soft sound',al_vib:'Vibrate (phones)',al_sys:'Show a system notification',al_sys_d:'Works while TachiMail is open in a tab. It cannot notify you after you close the tab.',
 al_detail:'Show in notification',al_d1:'Only “New message received”',al_d2:'Sender',al_d3:'Sender and subject',al_test:'Send a test alert',
 al_denied:'Your browser blocked notifications. Allow them in the site settings, then try again.',al_unsup:'This browser does not support notifications.',al_on:'Notifications are on.',
 al_new1:'New message received',al_newn:'{n} new messages',al_from:'From {s}',al_testmsg:'Test alert. Everything you turned on just ran once.',al_snd_blk:'Sound is blocked until you tap the page once.',
 cc_show:'Show code chip when a code arrives',cc_mask:'Hide codes (••••••)',cc_t:'Verification code',cc_from:'Verification code from {s}',cc_copy:'Copy',cc_copied:'Copied',cc_show_b:'Show',cc_close:'Dismiss code',cc_more:'+{n} more in the message',
 kb_on:'Keyboard shortcuts',kb_all:'See all shortcuts',kb_t:'Keyboard shortcuts',kb_g1:'Address',kb_g2:'Inbox',kb_g3:'Site',kb_c:'Copy address',kb_n:'New address',kb_r:'Refresh',kb_s:'Search',kb_jk:'Next / previous message',kb_o:'Copy latest code',kb_t2:'Theme',kb_l:'Language',kb_set:'Settings',kb_help:'This list',kb_off:'Turn shortcuts off in Settings.',
 set_reset:'Reset preferences',set_wipe:'Clear all TachiMail data',set_local:'Preferences are stored on this device only.',set_reset_ok:'Preferences reset.',set_undo:'Undo',
 set_wipe_c:'Your current inbox will be removed from this browser and cannot be reopened. Continue?',a_set:'Settings'
});
Object.assign(L.bn,{
 set_t:'সেটিংস',set_close:'বন্ধ করুন',set_alerts:'নতুন মেইলের সতর্কতা',set_codes:'কোড',set_kb:'কীবোর্ড',set_dev:'এই ডিভাইস',
 al_title:'ট্যাব টাইটেলে সংখ্যা দেখান',al_sound:'হালকা শব্দ বাজান',al_vib:'ভাইব্রেট করুন (ফোন)',al_sys:'সিস্টেম নোটিফিকেশন দেখান',al_sys_d:'TachiMail কোনো ট্যাবে খোলা থাকলে কাজ করে। ট্যাব বন্ধ করলে নোটিফিকেশন আসবে না।',
 al_detail:'নোটিফিকেশনে যা দেখাবে',al_d1:'শুধু “নতুন মেসেজ এসেছে”',al_d2:'প্রেরক',al_d3:'প্রেরক ও বিষয়',al_test:'টেস্ট অ্যালার্ট পাঠান',
 al_denied:'আপনার ব্রাউজারে নোটিফিকেশন বন্ধ করা আছে। সাইট সেটিংসে অনুমতি দিয়ে আবার চেষ্টা করুন।',al_unsup:'এই ব্রাউজারে নোটিফিকেশন সমর্থিত নয়।',al_on:'নোটিফিকেশন চালু হয়েছে।',
 al_new1:'নতুন মেসেজ এসেছে',al_newn:'{n}টি নতুন মেসেজ',al_from:'প্রেরক: {s}',al_testmsg:'টেস্ট অ্যালার্ট। আপনার চালু করা সবকিছু একবার চলেছে।',al_snd_blk:'পেজে একবার ট্যাপ না করা পর্যন্ত শব্দ বন্ধ থাকবে।',
 cc_show:'কোড এলে কোড চিপ দেখান',cc_mask:'কোড লুকান (••••••)',cc_t:'ভেরিফিকেশন কোড',cc_from:'{s} থেকে ভেরিফিকেশন কোড',cc_copy:'কপি',cc_copied:'কপি হয়েছে',cc_show_b:'দেখান',cc_close:'কোড বন্ধ করুন',cc_more:'মেসেজে আরও {n}টি',
 kb_on:'কীবোর্ড শর্টকাট',kb_all:'সব শর্টকাট দেখুন',kb_t:'কীবোর্ড শর্টকাট',kb_g1:'ঠিকানা',kb_g2:'ইনবক্স',kb_g3:'সাইট',kb_c:'ঠিকানা কপি',kb_n:'নতুন ঠিকানা',kb_r:'রিফ্রেশ',kb_s:'খুঁজুন',kb_jk:'পরের / আগের মেসেজ',kb_o:'সর্বশেষ কোড কপি',kb_t2:'থিম',kb_l:'ভাষা',kb_set:'সেটিংস',kb_help:'এই তালিকা',kb_off:'সেটিংসে গিয়ে শর্টকাট বন্ধ করা যায়।',
 set_reset:'পছন্দ রিসেট',set_wipe:'TachiMail-এর সব ডেটা মুছুন',set_local:'পছন্দগুলো শুধু এই ডিভাইসে থাকে।',set_reset_ok:'পছন্দ রিসেট হয়েছে।',set_undo:'ফিরিয়ে আনুন',
 set_wipe_c:'আপনার বর্তমান ইনবক্স এই ব্রাউজার থেকে মুছে যাবে এবং আর খোলা যাবে না। চালিয়ে যাবেন?',a_set:'সেটিংস'
});
Object.assign(IC,{
 gear:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
 bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>'
});
Object.assign(IC,{x:'<path d="M6 6l12 12M18 6L6 18"/>'});
/* ===== v5.1 strings ===== */
Object.assign(L.en,{
 qr_t:'Use this address on your phone',qr_show:'Show QR code',qr_share:'Share',qr_share_a:'Share address',qr_note:'The QR shares the address only. Messages can be read only in this browser.',qr_alt:'QR code for {a}',qr_exp:'This address has expired.',
 kb_q:'Show QR code',kb_sv:'Save menu (message open)',
 sv_t:'Save or print',sv_txt:'Save as text',sv_html:'Save as web page',sv_print:'Print / PDF',sv_note:'Saved on your device only.',sv_done:'Saved to your device. TachiMail does not keep a copy.',sv_blocked:'Your browser blocked printing.',sv_hdr_from:'From',sv_hdr_to:'To',sv_hdr_date:'Date',sv_hdr_sub:'Subject',sv_foot:'Saved from TachiMail on {d}',sv_wait:'The message is still loading.',
 set_read:'Reading',rd_size:'Text size',rd_s:'Small',rd_m:'Medium',rd_l:'Large',rd_dens:'Inbox density',rd_d1:'Comfortable',rd_d2:'Compact',rd_prev:'The quick brown fox jumps over the lazy dog.',rd_note:'Some emails use their own fonts and may not resize.'
});
Object.assign(L.bn,{
 qr_t:'এই ঠিকানা ফোনে ব্যবহার করুন',qr_show:'QR কোড দেখান',qr_share:'শেয়ার',qr_share_a:'ঠিকানা শেয়ার করুন',qr_note:'QR শুধু ঠিকানা শেয়ার করে। মেইল শুধু এই ব্রাউজারেই পড়া যাবে।',qr_alt:'{a} এর QR কোড',qr_exp:'এই ঠিকানার মেয়াদ শেষ হয়েছে।',
 kb_q:'QR কোড দেখান',kb_sv:'সেভ মেনু (মেইল খোলা থাকলে)',
 sv_t:'সেভ বা প্রিন্ট',sv_txt:'টেক্সট হিসেবে সেভ',sv_html:'ওয়েব পেজ হিসেবে সেভ',sv_print:'প্রিন্ট / PDF',sv_note:'শুধু আপনার ডিভাইসে সেভ হয়।',sv_done:'আপনার ডিভাইসে সেভ হয়েছে। TachiMail কোনো কপি রাখে না।',sv_blocked:'আপনার ব্রাউজার প্রিন্ট আটকে দিয়েছে।',sv_hdr_from:'প্রেরক',sv_hdr_to:'প্রাপক',sv_hdr_date:'তারিখ',sv_hdr_sub:'বিষয়',sv_foot:'TachiMail থেকে {d} তারিখে সেভ করা',sv_wait:'মেইলটি এখনও লোড হচ্ছে।',
 set_read:'পড়ার সেটিং',rd_size:'লেখার আকার',rd_s:'ছোট',rd_m:'মাঝারি',rd_l:'বড়',rd_dens:'ইনবক্সের ঘনত্ব',rd_d1:'স্বাচ্ছন্দ্যময়',rd_d2:'ঘন',rd_prev:'দ্রুত বাদামী শেয়াল অলস কুকুরের ওপর দিয়ে লাফ দেয়।',rd_note:'কিছু মেইল নিজস্ব ফন্ট ব্যবহার করে, সেগুলোর আকার বদলাতে নাও পারে।'
});
Object.assign(IC,{
 qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v1M14 21h3M21 18v3M18 21h0"/>',
 share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
 download:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
 print:'<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7" rx="1"/>'
});

/* ===== v5.2 strings ===== */
Object.assign(L.en,{
 rc_on:'Remember recent addresses',rc_on_d:'Up to 5 addresses stay on this device until they expire. While on, a replaced inbox is not deleted early. Turn off to erase the list.',rc_t:'Recent addresses',rc_btn:'Recent addresses',rc_clear:'Clear recent',rc_gone:'That address has expired.',rc_min:'min',rc_cur:'current',
 ins_t:'Install TachiMail',ins_d:'Opens like an app, one tap from your home screen.',ins_b:'Install',ins_c_d:'Opens like an app, one tap away.',ins_later:'Not now',ins_done:'Installed ✓',upd_t:'New version ready',upd_b:'Reload'
});
Object.assign(L.bn,{
 rc_on:'সাম্প্রতিক ঠিকানা মনে রাখুন',rc_on_d:'মেয়াদ শেষ না হওয়া পর্যন্ত সর্বোচ্চ ৫টি ঠিকানা এই ডিভাইসে থাকে। চালু থাকলে বদলানো ইনবক্স আগেভাগে মুছে ফেলা হয় না। বন্ধ করলে তালিকা মুছে যায়।',rc_t:'সাম্প্রতিক ঠিকানা',rc_btn:'সাম্প্রতিক ঠিকানা',rc_clear:'তালিকা মুছুন',rc_gone:'এই ঠিকানার মেয়াদ শেষ হয়েছে।',rc_min:'মিনিট',rc_cur:'বর্তমান',
 ins_t:'TachiMail ইনস্টল করুন',ins_d:'অ্যাপের মতো খোলে, হোম স্ক্রিন থেকে এক ট্যাপে।',ins_b:'ইনস্টল',ins_c_d:'অ্যাপের মতো খোলে, এক ট্যাপেই।',ins_later:'এখন নয়',ins_done:'ইনস্টল হয়েছে ✓',upd_t:'নতুন সংস্করণ প্রস্তুত',upd_b:'রিলোড'
});
Object.assign(IC,{clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'});

/* ===== v5.4 reviews strings ===== */
Object.assign(L.en,{
 rv_write:'Write a review',rv_form_t:'Share your experience',rv_rate:'Your rating',rv_star:'{n} out of 5',rv_name:'Name (optional)',rv_name_ph:'Leave empty to stay anonymous',rv_text:'Your review',rv_cnt:'{n}/400 · at least 15 characters',
 rv_consent:'I agree that TachiMail may publish this review with the name shown above (or as “Anonymous”).',rv_note:'Reviews are checked before they appear. Please do not include links, email addresses or private information.',rv_send:'Send review',rv_sending:'Sending…',
 rv_thanks:'Thank you! Your review was received and will appear after it has been checked.',rv_anon:'Anonymous',rv_mod:'Approved by TachiMail',
 rv_e_consent:'Please tick the agreement box.',rv_e_rating:'Please choose a rating.',rv_e_short:'Please write at least 15 characters.',rv_e_links:'Please remove links and email addresses.',rv_e_rate:'You have sent enough reviews for today. Please try again tomorrow.',rv_e_other:'The review could not be sent. Please try again later.'
});
Object.assign(L.bn,{
 rv_write:'রিভিউ লিখুন',rv_form_t:'আপনার অভিজ্ঞতা জানান',rv_rate:'আপনার রেটিং',rv_star:'৫-এর মধ্যে {n}',rv_name:'নাম (ঐচ্ছিক)',rv_name_ph:'খালি রাখলে নাম প্রকাশ হবে না',rv_text:'আপনার রিভিউ',rv_cnt:'{n}/৪০০ · কমপক্ষে ১৫ অক্ষর',
 rv_consent:'আমি সম্মতি দিচ্ছি যে TachiMail এই রিভিউ উপরের নামে (বা “নামহীন” হিসেবে) প্রকাশ করতে পারে।',rv_note:'রিভিউ যাচাইয়ের পরে প্রকাশিত হয়। অনুগ্রহ করে লিংক, ইমেইল ঠিকানা বা ব্যক্তিগত তথ্য দেবেন না।',rv_send:'রিভিউ পাঠান',rv_sending:'পাঠানো হচ্ছে…',
 rv_thanks:'ধন্যবাদ! আপনার রিভিউ পেয়েছি, যাচাইয়ের পরে প্রকাশিত হবে।',rv_anon:'নামহীন',rv_mod:'TachiMail কর্তৃক অনুমোদিত',
 rv_e_consent:'অনুগ্রহ করে সম্মতির বক্সে টিক দিন।',rv_e_rating:'অনুগ্রহ করে একটি রেটিং বেছে নিন।',rv_e_short:'অনুগ্রহ করে কমপক্ষে ১৫ অক্ষর লিখুন।',rv_e_links:'অনুগ্রহ করে লিংক ও ইমেইল ঠিকানা সরিয়ে দিন।',rv_e_rate:'আজকের জন্য যথেষ্ট রিভিউ পাঠিয়েছেন। কাল আবার চেষ্টা করুন।',rv_e_other:'রিভিউ পাঠানো যায়নি। পরে আবার চেষ্টা করুন।'
});

/* ===== merge strings ===== */
Object.assign(L.en,{flow_a:'Step',flow_hint:'Drag the envelope along the path, or use the arrow keys.'});
Object.assign(L.bn,{flow_a:'ধাপ',flow_hint:'এনভেলপটি পথ ধরে টেনে নিন, অথবা তীর কী ব্যবহার করুন।'});

const PGKEYS=['guide','safe','disc','tips','where','road','install','support'];
const REVIEWS=[]; /* add real reviews here: {n:'Name',r:5,m:'Message'} */
Object.assign(L.en,{s_otp:'Verification code detected',s_copy:'Copy code',s_expd:'Code expired',s_more:'{n} other possible codes',s_link:'Verification link detected',s_reset:'Password reset link detected',s_login:'Login link detected',s_open:'Open verification link',s_openw:'Open anyway',s_other:'Other links',s_none:'No verification code detected.',s_fail:'Smart analysis unavailable for this email.',s_ing:'Analyzing email…',s_hist:'Smart OTP history',s_all:'All',s_act:'Active',s_expf:'Expired',s_unk:'No expiry info',s_hide:'Hide codes',s_show:'Show codes',s_conf:'This link looks unusual. Open it anyway?',s_warn:'This link may be unsafe.',s_verify:'Verify',s_nohist:'No codes in this filter.',w_ip:'The address is an IP number.',w_puny:'The domain uses look-alike characters.',w_sub:'Unusually many subdomains.',w_http:'The link is not encrypted (HTTP).',w_user:'The link contains a hidden login part.',w_mismatch:'The link text shows a different site than where it goes.',fb:'Your inbox is running on a backup mail service right now.',st_tm:'Backup mail service',gen:'Generate',del:'Delete',exp:'Expires in',expd:'This inbox expired. Creating a new one…',deleted:'Inbox deleted',delfail:'Could not delete the inbox on the server. It will expire on its own.',noinbox:'No active inbox. Tap Generate to get a new address.',confdel:'Delete this inbox and all its messages now?',gen_ok:'New address ready',d_title:'Detected in this email',d_otp:'Codes',d_link:'Links',d_verify:'Verification',d_warn:'Only open links you expect, and check the address first.',d_open:'Open',d_copy:'Copy link',linkcopied:'Link copied',n_guide:'How to use',n_safe:'Safety tips',n_status:'Status',n_tools:'Our tools',n_disc:'Disclaimer',n_tips:'Tips & blog',n_where:'Where to use',n_road:'Changelog & roadmap',n_install:'Install app',n_support:'Support us',n_reviews:'Reviews',n_more:'More',f_learn:'Learn',f_legal:'Legal',f_help:'Help',
ct_mail:'Email',ct_phone:'Phone',ct_fbo:'Facebook · Official page',ct_fbd:'Facebook · Developer page',
st_lead:'Is everything working? Check the services behind your inbox.',st_site:'TachiMail website',st_mt:'Main mail service',st_gm:'Backup mail service',st_ok:'Working',st_bad:'Not reachable',st_chk:'Checking…',st_re:'Check again',st_note:'Generate tries the main mail service first and switches to a backup service if it is down. If all of them are down, no inbox can load. Try again in a few minutes.',
tl_lead:'Projects built under Development by TACHIN.',tl_open:'Open',tl_ai:'An AI project by TACHIN.',tl_mail:'Free temporary email. You are here.',tl_vx:'Online IT and digital skills training: web development, graphic design, digital marketing, video editing, freelancing, AI and automation.',
rv_lead:'What people say about TachiMail.',rv_list:'Reviews',rv_empty:'No reviews published yet. Be the first to share yours.',rv_name:'Your name',rv_rate:'Your rating',rv_msg:'Your review',rv_wa:'Send on WhatsApp',rv_mail:'Send by email',rv_note:'Reviews are sent to the developer and published here after approval.',rv_fill:'Write your review first',
nf_t:'Page not found',nf_b:'That page does not exist or has moved.',nf_btn:'Back to home',
pg:{
guide:['A quick walkthrough, from opening the site to reading your code.',[['1. Open TachiMail','Your temporary address is created automatically when the page loads. It takes a few seconds.'],['2. Copy the address','Tap Copy next to the address, then paste it into the sign-up form of the site you are using.'],['3. Wait for the message','The inbox checks for new mail every few seconds. You can also tap Refresh.'],['4. Open it and copy the code','Open the message. TachiMail shows the code and any verification link at the top, so you can copy the code or open the link in one tap.'],['5. Watch the countdown','The primary provider may supply an expiry; otherwise TachiMail uses an approximately one-hour timer. When it ends, the site stops using that session. Provider-side messages may remain under the provider’s own retention policy. Tap Generate for a fresh address.']]],
safe:['Use TachiMail where it helps and avoid it where it can hurt.',[['Good for','Free trials, newsletters, downloads, forum and game sign-ups, and any site you do not fully trust.'],['Not for','Banking, email accounts, social media accounts you want to keep, and government or work accounts. You cannot recover them if the address is lost.'],['Anyone can read it','Anyone who learns the address can try to open the inbox. Never receive passwords or private documents here.'],['Watch for phishing','Be careful with links in unexpected messages and check the sender before you tap anything.'],['Messages are temporary','Mail can disappear at any time. Save what you need somewhere else straight away.'],['Never share codes','A one-time code can grant access to an account. Do not share it with anyone or paste it into an unexpected page.'],['Remote images','Keep remote images blocked unless you have a good reason to load them; the remote host may learn that the message was opened.'],['Browser data','Clearing local site data removes browser-side session details but does not guarantee deletion by the mail provider.']]],
disc:['Please read this before relying on the service.',[['Service as is','TachiMail is provided free and as is, with no guarantee that it will always be available or free of errors.'],['Third-party services','Mail is delivered through outside services. We do not control them and are not responsible for their delays or outages.'],['Storage notice','This site keeps your address, its expiry time, language, theme and (for backup services) a session token in your browser storage. Nothing is stored on a TachiMail server.'],['Your responsibility','You are responsible for how you use your address and for any account you create with it.']]],
tips:['Short reads on keeping your real inbox clean.',[['Keep your real email for people','Give your main address to friends, work and banks. Use a temporary one for forms that only need a code.'],['Spot a spam message','Urgent threats, odd links, prizes you did not enter and misspelled sender names are common warning signs.'],['Copy codes quickly','Many verification codes expire within minutes, so keep the sign-up page open while you wait.'],['Still use a strong password','A temporary address does not protect the account you create. Pick a unique password for every site.']]],
where:['Ideas for when a temporary address makes sense.',[['Free trials','Try a service without handing over your real address.'],['Downloads and PDFs','Many sites ask for an email before a download. A temporary address is enough.'],['Newsletters and offers','Get a discount code once, without months of marketing mail afterwards.'],['Games and forums','Sign up for communities you are only checking out.'],['Testing your own app','Developers can use it to test sign-up and verification flows.']]],
road:['What changed, and what we plan to do next.',[['v3.3 · October 2026','Smart OTP: codes, verification links, expiry and service are detected in every email, with an OTP history and optional code hiding.'],['v3.2 · October 2026','Mail service integration: Generate button, one-hour countdown, delete inbox, and automatic detection of codes and verification links.'],['v3.1 · October 2026','More pages: guide, safety tips, status, tools, reviews, support, install help and contact links.'],['v3.0 · October 2026','Full website with splash video, Bangla and English, light and dark mode, and a report option.'],['Planned','Public reviews saved online, so approved reviews appear here automatically.'],['Planned','An installable app experience for phones.'],['Planned','More tools under Development by TACHIN.']]],
install:['Add TachiMail to your home screen for one-tap access.',[['On Android (Chrome)','Open the menu with the three dots, then choose Add to Home screen or Install app.'],['On iPhone (Safari)','Tap the Share button, then choose Add to Home Screen.'],['On a computer','In Chrome or Edge, use the install icon in the address bar if it appears, or bookmark the page.']]],
support:['TachiMail is free. Here is how you can help it grow.',[['Share TachiMail','Send the link to friends and family who sign up for things online.'],['Follow us','Follow the official Facebook page and Instagram for updates.'],['Share feedback','Tell us what you think using the Contact page.'],['Report problems','Found a bug or a bad message? Use the Report page.']]]}});
Object.assign(L.bn,{s_otp:'ভেরিফিকেশন কোড পাওয়া গেছে',s_copy:'কোড কপি',s_expd:'কোডের মেয়াদ শেষ',s_more:'আরও {n}টি সম্ভাব্য কোড',s_link:'ভেরিফিকেশন লিংক পাওয়া গেছে',s_reset:'পাসওয়ার্ড রিসেট লিংক পাওয়া গেছে',s_login:'লগইন লিংক পাওয়া গেছে',s_open:'ভেরিফিকেশন লিংক খুলুন',s_openw:'তবুও খুলুন',s_other:'অন্যান্য লিংক',s_none:'কোনো ভেরিফিকেশন কোড পাওয়া যায়নি।',s_fail:'এই ইমেইলের জন্য স্মার্ট বিশ্লেষণ পাওয়া যাচ্ছে না।',s_ing:'ইমেইল বিশ্লেষণ হচ্ছে…',s_hist:'স্মার্ট OTP হিস্টরি',s_all:'সব',s_act:'সক্রিয়',s_expf:'মেয়াদোত্তীর্ণ',s_unk:'মেয়াদ অজানা',s_hide:'কোড লুকান',s_show:'কোড দেখান',s_conf:'এই লিংকটি অস্বাভাবিক দেখাচ্ছে। তবুও খুলবেন?',s_warn:'এই লিংকটি নিরাপদ নাও হতে পারে।',s_verify:'ভেরিফাই',s_nohist:'এই ফিল্টারে কোনো কোড নেই।',w_ip:'ঠিকানাটি একটি আইপি নম্বর।',w_puny:'ডোমেইনে একই রকম দেখতে অক্ষর আছে।',w_sub:'অস্বাভাবিক বেশি সাবডোমেইন।',w_http:'লিংকটি এনক্রিপ্টেড নয় (HTTP)।',w_user:'লিংকে লুকানো লগইন অংশ আছে।',w_mismatch:'লিংকের লেখা যে সাইট দেখায়, আসলে অন্য সাইটে যায়।',fb:'এই মুহূর্তে আপনার ইনবক্স ব্যাকআপ মেইল সার্ভিসে চলছে।',st_tm:'ব্যাকআপ মেইল সার্ভিস',gen:'জেনারেট',del:'মুছুন',exp:'মেয়াদ বাকি',expd:'এই ইনবক্সের মেয়াদ শেষ। নতুন তৈরি হচ্ছে…',deleted:'ইনবক্স মুছে ফেলা হয়েছে',delfail:'সার্ভার থেকে ইনবক্স মোছা যায়নি। এটি নিজে থেকেই মেয়াদ শেষে মুছে যাবে।',noinbox:'কোনো সক্রিয় ইনবক্স নেই। নতুন ঠিকানার জন্য জেনারেট চাপুন।',confdel:'এই ইনবক্স ও এর সব মেসেজ এখনই মুছবেন?',gen_ok:'নতুন ঠিকানা তৈরি',d_title:'এই ইমেইলে যা পাওয়া গেছে',d_otp:'কোড',d_link:'লিংক',d_verify:'ভেরিফিকেশন',d_warn:'যে লিংক আশা করছেন শুধু সেগুলোই খুলুন, আগে ঠিকানা দেখে নিন।',d_open:'খুলুন',d_copy:'লিংক কপি',linkcopied:'লিংক কপি হয়েছে',n_guide:'ব্যবহার গাইড',n_safe:'নিরাপত্তা টিপস',n_status:'স্ট্যাটাস',n_tools:'আমাদের টুল',n_disc:'ডিসক্লেইমার',n_tips:'টিপস ও ব্লগ',n_where:'কোথায় ব্যবহার করবেন',n_road:'চেঞ্জলগ ও রোডম্যাপ',n_install:'অ্যাপ ইনস্টল',n_support:'সাপোর্ট',n_reviews:'রিভিউ',n_more:'আরও',f_learn:'শিখুন',f_legal:'আইনি',f_help:'সাহায্য',
ct_mail:'ইমেইল',ct_phone:'ফোন',ct_fbo:'ফেসবুক · অফিসিয়াল পেজ',ct_fbd:'ফেসবুক · ডেভেলপার পেজ',
st_lead:'সবকিছু ঠিক আছে তো? আপনার ইনবক্সের পেছনের সার্ভিসগুলো দেখুন।',st_site:'TachiMail ওয়েবসাইট',st_mt:'প্রধান মেইল সার্ভিস',st_gm:'ব্যাকআপ মেইল সার্ভিস',st_ok:'চালু আছে',st_bad:'পৌঁছানো যাচ্ছে না',st_chk:'চেক হচ্ছে…',st_re:'আবার চেক করুন',st_note:'জেনারেট আগে প্রধান মেইল সার্ভিস দিয়ে চেষ্টা করে, বন্ধ থাকলে ব্যাকআপ সার্ভিসে যায়। সবগুলো বন্ধ থাকলে ইনবক্স লোড হবে না। কয়েক মিনিট পর আবার চেষ্টা করুন।',
tl_lead:'Development by TACHIN নামে তৈরি প্রজেক্টগুলো।',tl_open:'খুলুন',tl_ai:'TACHIN-এর একটি এআই প্রজেক্ট।',tl_mail:'ফ্রি অস্থায়ী ইমেইল। আপনি এখানেই আছেন।',tl_vx:'অনলাইনে আইটি ও ডিজিটাল স্কিল প্রশিক্ষণ: ওয়েব ডেভেলপমেন্ট, গ্রাফিক ডিজাইন, ডিজিটাল মার্কেটিং, ভিডিও এডিটিং, ফ্রিল্যান্সিং, এআই ও অটোমেশন।',
rv_lead:'TachiMail নিয়ে মানুষ কী বলছে।',rv_list:'রিভিউ',rv_empty:'এখনো কোনো রিভিউ প্রকাশ হয়নি। প্রথম রিভিউটা আপনিই দিন।',rv_name:'আপনার নাম',rv_rate:'আপনার রেটিং',rv_msg:'আপনার রিভিউ',rv_wa:'WhatsApp-এ পাঠান',rv_mail:'ইমেইলে পাঠান',rv_note:'রিভিউ ডেভেলপারের কাছে যায় এবং অনুমোদনের পর এখানে প্রকাশিত হয়।',rv_fill:'আগে রিভিউ লিখুন',
nf_t:'পেজটি পাওয়া যায়নি',nf_b:'এই পেজটি নেই অথবা সরিয়ে ফেলা হয়েছে।',nf_btn:'হোমে ফিরুন',
pg:{
guide:['সাইট খোলা থেকে কোড পড়া পর্যন্ত দ্রুত ধাপগুলো।',[['১. TachiMail খুলুন','পেজ লোড হলে আপনার অস্থায়ী ঠিকানা নিজে থেকেই তৈরি হয়। কয়েক সেকেন্ড লাগে।'],['২. ঠিকানা কপি করুন','ঠিকানার পাশে কপি চাপুন, তারপর যে সাইটে সাইন আপ করছেন তার ফর্মে পেস্ট করুন।'],['৩. মেসেজের অপেক্ষা করুন','ইনবক্স কয়েক সেকেন্ড পরপর নতুন মেইল দেখে। চাইলে রিফ্রেশও চাপতে পারেন।'],['৪. খুলে কোড কপি করুন','মেসেজ খুলুন। TachiMail উপরেই কোড ও ভেরিফিকেশন লিংক দেখায়, এক ট্যাপে কোড কপি বা লিংক খুলতে পারবেন।'],['৫. কাউন্টডাউন খেয়াল রাখুন','প্রধান প্রোভাইডার মেয়াদ দিলে অ্যাপ সেটি ব্যবহার করে; না দিলে TachiMail প্রায় এক ঘণ্টার টাইমার দেয়। সময় শেষ হলে সাইট ওই সেশন ব্যবহার বন্ধ করে। প্রোভাইডারের নিজস্ব নীতি অনুযায়ী মেইল সেখানে থেকে যেতে পারে। নতুন ঠিকানার জন্য জেনারেট চাপুন।']]],
safe:['যেখানে কাজে লাগে সেখানে ব্যবহার করুন, যেখানে ক্ষতি হতে পারে সেখানে নয়।',[['যেসবের জন্য ভালো','ফ্রি ট্রায়াল, নিউজলেটার, ডাউনলোড, ফোরাম ও গেমের সাইন আপ, আর যেসব সাইটকে পুরোপুরি বিশ্বাস করেন না।'],['যেসবের জন্য নয়','ব্যাংকিং, ইমেইল অ্যাকাউন্ট, যে সোশ্যাল মিডিয়া অ্যাকাউন্ট রাখতে চান, এবং সরকারি বা অফিসের অ্যাকাউন্ট। ঠিকানা হারালে এগুলো ফিরে পাবেন না।'],['যে কেউ পড়তে পারে','যে কেউ ঠিকানা জানলে ইনবক্স খোলার চেষ্টা করতে পারে। এখানে কখনো পাসওয়ার্ড বা ব্যক্তিগত ডকুমেন্ট নেবেন না।'],['ফিশিং থেকে সাবধান','অপ্রত্যাশিত মেসেজের লিংকে সতর্ক থাকুন, কিছুতে চাপ দেওয়ার আগে সেন্ডার দেখে নিন।'],['মেসেজ অস্থায়ী','মেইল যেকোনো সময় মুছে যেতে পারে। যা দরকার তা সাথে সাথে অন্য জায়গায় সেভ করুন।'],['কোড কাউকে দেবেন না','একবার ব্যবহারযোগ্য ভেরিফিকেশন কোড কাউকে দেবেন না এবং অচেনা বা অপ্রত্যাশিত কোনো পেজে বসাবেন না।'],['রিমোট ছবি','প্রয়োজন না হলে ইমেইলের দূরবর্তী ছবি লোড করবেন না। ছবি লোড করলে বাইরের সার্ভার বুঝতে পারে যে মেসেজটি খোলা হয়েছে।'],['ব্রাউজারের ডেটা','ব্রাউজারের সাইট ডেটা মুছলে এই ডিভাইসে রাখা সেশন তথ্য মুছে যেতে পারে; তবে এতে মেইল প্রোভাইডারের সার্ভার থেকে মেইল মুছে যাওয়ার নিশ্চয়তা নেই।']]],
disc:['সার্ভিসের ওপর নির্ভর করার আগে এটি পড়ুন।',[['যেমন আছে তেমন','TachiMail ফ্রি এবং যেমন আছে তেমন দেওয়া হয়। সবসময় চালু থাকবে বা ত্রুটিমুক্ত হবে, এমন কোনো নিশ্চয়তা নেই।'],['তৃতীয় পক্ষের সার্ভিস','মেইল আসে বাইরের সার্ভিসের মাধ্যমে। সেগুলো আমাদের নিয়ন্ত্রণে নেই, তাদের দেরি বা বন্ধ থাকার দায় আমরা নিই না।'],['স্টোরেজ নোটিস','এই সাইট আপনার ঠিকানা, তার মেয়াদ, ভাষা, থিম ও (ব্যাকআপ সার্ভিসের ক্ষেত্রে) একটি সেশন টোকেন ব্রাউজারের স্টোরেজে রাখে। TachiMail-এর কোনো সার্ভারে কিছু জমা থাকে না।'],['আপনার দায়িত্ব','ঠিকানা কীভাবে ব্যবহার করছেন এবং তা দিয়ে কোন অ্যাকাউন্ট খুলছেন, তার দায়িত্ব আপনার।']]],
tips:['আসল ইনবক্স পরিষ্কার রাখার ছোট ছোট লেখা।',[['আসল ইমেইল রাখুন মানুষের জন্য','মূল ঠিকানা বন্ধু, অফিস ও ব্যাংকের জন্য রাখুন। যে ফর্মে শুধু কোড লাগে সেখানে অস্থায়ী ঠিকানা দিন।'],['স্প্যাম মেসেজ চিনুন','জরুরি হুমকি, অদ্ভুত লিংক, না চাওয়া পুরস্কার আর ভুল বানানের সেন্ডার নাম, এগুলো সাধারণ সতর্কসংকেত।'],['কোড তাড়াতাড়ি কপি করুন','অনেক ভেরিফিকেশন কোড কয়েক মিনিটে মেয়াদ হারায়, তাই অপেক্ষার সময় সাইন আপ পেজ খোলা রাখুন।'],['তবুও শক্ত পাসওয়ার্ড দিন','অস্থায়ী ঠিকানা আপনার খোলা অ্যাকাউন্টকে সুরক্ষা দেয় না। প্রতিটি সাইটে আলাদা পাসওয়ার্ড দিন।']]],
where:['কখন অস্থায়ী ঠিকানা কাজে লাগে, তার কিছু আইডিয়া।',[['ফ্রি ট্রায়াল','আসল ঠিকানা না দিয়েই একটি সার্ভিস ঘুরে দেখুন।'],['ডাউনলোড ও পিডিএফ','অনেক সাইট ডাউনলোডের আগে ইমেইল চায়। অস্থায়ী ঠিকানাই যথেষ্ট।'],['নিউজলেটার ও অফার','একবার ডিসকাউন্ট কোড নিন, পরে মাসের পর মাস প্রচারের মেইল ছাড়াই।'],['গেম ও ফোরাম','যেসব কমিউনিটি শুধু দেখে নিচ্ছেন সেখানে সাইন আপ করুন।'],['নিজের অ্যাপ টেস্ট করা','ডেভেলপাররা সাইন আপ ও ভেরিফিকেশন ফ্লো টেস্ট করতে ব্যবহার করতে পারেন।']]],
road:['কী বদলেছে, আর পরে কী করার পরিকল্পনা আছে।',[['v3.3 · অক্টোবর ২০২৬','স্মার্ট OTP: প্রতিটি ইমেইলে কোড, ভেরিফিকেশন লিংক, মেয়াদ ও সার্ভিস চেনা, সাথে OTP হিস্টরি ও কোড লুকানোর অপশন।'],['v3.2 · অক্টোবর ২০২৬','মেইল সার্ভিস ইন্টিগ্রেশন: জেনারেট বাটন, এক ঘণ্টার কাউন্টডাউন, ইনবক্স মোছা, এবং কোড ও ভেরিফিকেশন লিংক নিজে থেকে চেনা।'],['v3.1 · অক্টোবর ২০২৬','আরও পেজ: গাইড, নিরাপত্তা টিপস, স্ট্যাটাস, টুল, রিভিউ, সাপোর্ট, ইনস্টল সাহায্য ও যোগাযোগের লিংক।'],['v3.0 · অক্টোবর ২০২৬','স্প্ল্যাশ ভিডিও, বাংলা ও ইংরেজি, লাইট ও ডার্ক মোড এবং রিপোর্ট অপশনসহ পূর্ণাঙ্গ ওয়েবসাইট।'],['পরিকল্পনা','অনলাইনে সেভ হওয়া পাবলিক রিভিউ, যাতে অনুমোদিত রিভিউ নিজে থেকেই এখানে আসে।'],['পরিকল্পনা','ফোনের জন্য ইনস্টল করা যায় এমন অ্যাপ অভিজ্ঞতা।'],['পরিকল্পনা','Development by TACHIN নামে আরও টুল।']]],
install:['এক ট্যাপে খুলতে TachiMail হোম স্ক্রিনে যোগ করুন।',[['অ্যান্ড্রয়েডে (Chrome)','তিন ডটের মেনু খুলে Add to Home screen বা Install app বেছে নিন।'],['আইফোনে (Safari)','শেয়ার বাটনে চাপ দিয়ে Add to Home Screen বেছে নিন।'],['কম্পিউটারে','Chrome বা Edge-এ অ্যাড্রেস বারে ইনস্টল আইকন দেখালে সেটা ব্যবহার করুন, নয়তো পেজটি বুকমার্ক করুন।']]],
support:['TachiMail ফ্রি। এটি বড় হতে আপনি যেভাবে সাহায্য করতে পারেন।',[['TachiMail শেয়ার করুন','অনলাইনে সাইন আপ করে এমন বন্ধু ও পরিবারকে লিংক পাঠান।'],['ফলো করুন','আপডেটের জন্য অফিসিয়াল ফেসবুক পেজ ও ইনস্টাগ্রাম ফলো করুন।'],['মতামত জানান','TachiMail সম্পর্কে আপনার অভিজ্ঞতা Contact পেজে জানান।'],['সমস্যা জানান','বাগ বা খারাপ মেসেজ পেয়েছেন? রিপোর্ট পেজ ব্যবহার করুন।']]]}});
Object.assign(L.en,{chips:['Web Development','Graphic Design','Digital Marketing','Video Editing','Freelancing','AI & Automation'],expired:'This inbox has expired. Generate a new address when you are ready.',copyfail:"Couldn't copy automatically. Please select and copy it manually.",confgen:'Generate a new address? Your current inbox and its messages will be discarded.',deleted_local:"Removed from this browser. TachiMail can't delete this inbox on the backup provider's server.",e_off:"You're offline. We'll retry when your connection is back.",e_rate:'The mail service asked us to slow down. Retrying shortly.',e_prov:'The mail service is having problems. Retrying shortly.',e_net:"Couldn't reach the mail service. Retrying shortly.",refresh_fail:"Couldn't refresh. See the message above.",img_blocked:'Remote images are blocked to protect your privacy.',img_load:'Load images',mail_body:'Email message content',a_lang:'Switch language',a_light:'Switch to light mode',a_dark:'Switch to dark mode',a_menu:'Menu',a_back:'Back to inbox',a_rep:'Report this message'});Object.assign(L.bn,{chips:['ওয়েব ডেভেলপমেন্ট','গ্রাফিক ডিজাইন','ডিজিটাল মার্কেটিং','ভিডিও এডিটিং','ফ্রিল্যান্সিং','এআই ও অটোমেশন'],expired:'এই ইনবক্সের মেয়াদ শেষ হয়েছে। নতুন ঠিকানা পেতে Generate চাপুন।',copyfail:'স্বয়ংক্রিয়ভাবে কপি করা যায়নি। নিজে সিলেক্ট করে কপি করুন।',confgen:'নতুন ঠিকানা তৈরি করবেন? বর্তমান ইনবক্স ও এর মেসেজ বাদ যাবে।',deleted_local:'এই ব্রাউজার থেকে সরানো হয়েছে। ব্যাকআপ সার্ভিসের সার্ভারে ইনবক্সটি TachiMail মুছতে পারে না।',e_off:'আপনি অফলাইনে আছেন। সংযোগ ফিরলে আবার চেষ্টা করা হবে।',e_rate:'মেইল সার্ভিস ধীরে চলতে বলেছে। একটু পরে আবার চেষ্টা হবে।',e_prov:'মেইল সার্ভিসে সমস্যা হচ্ছে। একটু পরে আবার চেষ্টা হবে।',e_net:'মেইল সার্ভিসে পৌঁছানো যায়নি। একটু পরে আবার চেষ্টা হবে।',refresh_fail:'রিফ্রেশ করা যায়নি। উপরের বার্তাটি দেখুন।',img_blocked:'গোপনীয়তা রক্ষায় বাইরের ছবি ব্লক করা আছে।',img_load:'ছবি দেখান',mail_body:'ইমেইলের বিষয়বস্তু',a_lang:'ভাষা বদলান',a_light:'লাইট মোডে যান',a_dark:'ডার্ক মোডে যান',a_menu:'মেনু',a_back:'ইনবক্সে ফিরুন',a_rep:'এই মেসেজ রিপোর্ট করুন'});
const TOOLS=[{n:'Tachi Ai',d:'tl_ai',u:'https://tachin-ai-server--tachinahmed.replit.app/',i:'ai'},{n:'TachiMail',d:'tl_mail',u:'#/home',i:'mail'},{n:'VintoxBd IT Institute',d:'tl_vx',u:'',i:'book'}];

let lang=store.get('tm_lang','en');if(!['en','bn'].includes(lang))lang='en';const t=k=>L[lang]?.[k]??L.en[k]??k;

Object.assign(L.en,{
 r_send:'Open email draft',r_copy:'Copy report details',r_copy_done:'Report details copied',r_min:'Please enter at least 5 characters before copying or opening a draft.',r_include_address:'Include my current temporary address (optional)',
 r_note:'No report is sent to TachiMail automatically. The first button only opens an email draft; you must press Send in your email app. If no email app opens or the draft is too long, use Copy report details and send it yourself. Your temporary address is excluded unless you tick the box above. Do not include passwords, OTPs or private message contents.',
 st_lead:'A careful, limited check of the website and the mail services behind your inbox.',st_site:'TachiMail page',st_mt:'NenzMail · primary',st_tm:'mail.tm · fallback',st_gm:'GuerrillaMail · fallback',
 st_ok:'Responding',st_bad:'Service error',st_chk:'Checking…',st_re:'Run checks again',
 st_note:'These are read-only checks. The page does not create test inboxes or send test emails. If you have an active inbox, its provider can be checked using that existing address. The mail.tm check only confirms its public domain list. A successful API response does not guarantee that a new inbox can be created or that a message will be delivered. Browser CORS/network blocks are shown as “Could not verify”, not “Offline”.',
 st_page_ok:'Page controls are available',st_page_detail:'A local check confirms that the main inbox controls loaded in this browser.',
 st_inbox_ok:'Existing inbox responds',st_inbox_count:'Read-only inbox request succeeded; {n} message(s) were listed. This does not test delivery of a new message.',
 st_not_tested:'Not tested',st_no_session:'No active inbox for this provider. The status page will not create a disposable test address.',
 st_unverified:'Could not verify',st_unverified_detail:'The browser could not confirm the API response. This may be caused by CORS, network access or a timeout; it does not prove the provider is offline.',
 st_not_found:'Inbox not found',st_not_found_detail:'The provider returned 404 for the current address. This is not counted as a successful inbox check; the address may have expired or been removed.',
 st_tm_ok:'Domain API responds',st_tm_detail:'The public domain list returned {n} active domain(s). Account creation and mail delivery were not tested.',
 st_tm_empty:'No active domains returned',st_tm_empty_detail:'The API responded, but it did not provide an active domain. A new inbox cannot be confirmed from this check.',
 st_in_progress:'Already checking',st_in_progress_detail:'An automatic inbox refresh is already running. Please run this check again after it finishes.',
 st_http_error:'HTTP error',st_rate_limited:'Rate limited',st_server_error:'Provider server error',st_last:'Last checked',ft_call_a:'Call either official phone number'
});
Object.assign(L.bn,{
 r_send:'ইমেইল ড্রাফট খুলুন',r_copy:'রিপোর্টের তথ্য কপি করুন',r_copy_done:'রিপোর্টের তথ্য কপি হয়েছে',r_min:'কপি বা ড্রাফট খোলার আগে অন্তত ৫টি অক্ষর লিখুন।',r_include_address:'আমার বর্তমান অস্থায়ী ইমেইল ঠিকানা যুক্ত করুন (ঐচ্ছিক)',
 r_note:'রিপোর্টটি স্বয়ংক্রিয়ভাবে TachiMail-এ জমা হয় না। প্রথম বাটন শুধু ইমেইল ড্রাফট খোলে; ইমেইল অ্যাপে Send আপনাকেই চাপতে হবে। ইমেইল অ্যাপ না খুললে বা ড্রাফট বেশি বড় হলে Copy report details ব্যবহার করে নিজে পাঠান। উপরের বক্সে টিক না দিলে অস্থায়ী ঠিকানা যোগ হবে না। পাসওয়ার্ড, OTP বা ব্যক্তিগত মেসেজের লেখা দেবেন না।',
 st_lead:'ওয়েবসাইট ও ইনবক্সের পেছনের মেইল সার্ভিসগুলোর সীমিত ও সতর্ক পরীক্ষা।',st_site:'TachiMail পেজ',st_mt:'NenzMail · প্রধান',st_tm:'mail.tm · ব্যাকআপ',st_gm:'GuerrillaMail · ব্যাকআপ',
 st_ok:'সাড়া দিচ্ছে',st_bad:'সার্ভিসে সমস্যা',st_chk:'পরীক্ষা হচ্ছে…',st_re:'আবার পরীক্ষা করুন',
 st_note:'এগুলো শুধু Read-only পরীক্ষা। এই পেজ নতুন টেস্ট ইনবক্স তৈরি বা টেস্ট ইমেইল পাঠায় না। সক্রিয় ইনবক্স থাকলে সেই বিদ্যমান ঠিকানা দিয়ে তার প্রোভাইডার পরীক্ষা করা হয়। mail.tm পরীক্ষায় শুধু তাদের পাবলিক ডোমেইন তালিকা যাচাই হয়। API সাড়া দিলেই নতুন ইনবক্স তৈরি বা মেইল পৌঁছানোর নিশ্চয়তা হয় না। ব্রাউজারের CORS/নেটওয়ার্ক বাধাকে “যাচাই করা যায়নি” দেখানো হয়, “অফলাইন” নয়।',
 st_page_ok:'পেজের কন্ট্রোল লোড হয়েছে',st_page_detail:'এই ব্রাউজারে ইনবক্সের প্রয়োজনীয় প্রধান কন্ট্রোল আছে কি না, তা স্থানীয়ভাবে যাচাই করা হয়েছে।',
 st_inbox_ok:'বর্তমান ইনবক্স সাড়া দিচ্ছে',st_inbox_count:'Read-only ইনবক্স অনুরোধ সফল; {n}টি মেসেজের তালিকা পাওয়া গেছে। নতুন মেইল পৌঁছায় কি না, এই পরীক্ষা তা যাচাই করে না।',
 st_not_tested:'পরীক্ষা করা হয়নি',st_no_session:'এই প্রোভাইডারের কোনো সক্রিয় ইনবক্স নেই। শুধু স্ট্যাটাস দেখানোর জন্য নতুন অস্থায়ী ঠিকানা তৈরি করা হবে না।',
 st_unverified:'যাচাই করা যায়নি',st_unverified_detail:'ব্রাউজার API-এর উত্তর নিশ্চিত করতে পারেনি। CORS, নেটওয়ার্ক বা টাইমআউটের কারণে হতে পারে; এর মানে এই নয় যে প্রোভাইডার বন্ধ।',
 st_not_found:'ইনবক্স পাওয়া যায়নি',st_not_found_detail:'বর্তমান ঠিকানার জন্য প্রোভাইডার 404 দিয়েছে। এটিকে সফল পরীক্ষা ধরা হচ্ছে না; ঠিকানার মেয়াদ শেষ বা সরানো হয়ে থাকতে পারে।',
 st_tm_ok:'ডোমেইন API সাড়া দিচ্ছে',st_tm_detail:'পাবলিক ডোমেইন তালিকায় {n}টি সক্রিয় ডোমেইন পাওয়া গেছে। অ্যাকাউন্ট তৈরি বা মেইল পৌঁছানো পরীক্ষা করা হয়নি।',
 st_tm_empty:'সক্রিয় ডোমেইন পাওয়া যায়নি',st_tm_empty_detail:'API সাড়া দিয়েছে, কিন্তু সক্রিয় ডোমেইন দেয়নি। এই পরীক্ষা দিয়ে নতুন ইনবক্স নিশ্চিত করা যাচ্ছে না।',
 st_in_progress:'ইতিমধ্যে পরীক্ষা চলছে',st_in_progress_detail:'অটোমেটিক ইনবক্স রিফ্রেশ চলছে। শেষ হলে আবার পরীক্ষা করুন।',
 st_http_error:'HTTP ত্রুটি',st_rate_limited:'অনুরোধের সীমা প্রয়োগ হয়েছে',st_server_error:'প্রোভাইডার সার্ভারে সমস্যা',st_last:'সর্বশেষ পরীক্ষা',ft_call_a:'দুটি অফিসিয়াল নম্বরের যেকোনো একটিতে কল করুন'
});

const PRIVACY_POLICY={
en:{
eyebrow:'A CLEAR LOOK AT YOUR DATA',title:'Your inbox is temporary. Your privacy should be clear.',
intro:'This page explains what TachiMail does in your browser, which external mail services handle your inbox, what may remain on your device, and what happens when an address expires. We aim to describe the current website behaviour—not promise controls that the service providers alone can perform.',
meta:['No TachiMail account','No in-house mail archive','Session timer: about one hour'],
sections:[
['The short version','TachiMail is a browser-based temporary email interface. You do not create a TachiMail account. The website itself does not operate a central mailbox database for your messages. Temporary addresses and incoming mail are handled by external mail providers, so those providers’ systems and policies matter.'],
['Information involved when you use the site','The page processes the temporary email address, inbox/session details needed to connect to the selected mail provider, message data returned by that provider, and the verification codes or links detected from a message. Your browser also keeps interface preferences such as language, theme and code-visibility choice. The website does not ask you to submit your personal email address or create a profile.'],
['How information is used','The address and provider session information are used to open and refresh your temporary inbox. Message content is displayed so you can read it; code and link detection runs in your browser to help identify useful parts. The current implementation does not send message text to an AI service and does not include an analytics or advertising-tracker integration.'],
['Email content and message access','Incoming email content is fetched from the mail provider and rendered in the inbox. The app’s smart detection examines the message in the browser. Email content and detected codes are not written to the site’s LocalStorage preferences/session record. However, the external provider necessarily processes and may temporarily retain the message on its own infrastructure. Anyone who knows a public temporary address may be able to access its inbox; do not treat it as private or use it for confidential communication.'],
['Storage in your browser','TachiMail uses LocalStorage for the active session record and interface preferences. Depending on the provider, the session record can contain the temporary address, its expiry time and a provider session token. If “Remember recent addresses” is enabled, up to five recent session records—including the details needed to reopen those inboxes—may remain on this device until they expire or you clear the recent list. Preferences include language, theme, code visibility, alerts and reading settings. SessionStorage also keeps a small flag for the intro splash in the current tab. Message bodies and detected OTP codes are not written into these app storage records. Clearing this site’s browser data removes locally stored records and preferences, but does not send a deletion request to a mail provider.'],
['External mail providers and resources','The current code connects to NenzMail (api.nenzmail.com) as its primary provider and includes mail.tm and GuerrillaMail as fallback providers. Your browser communicates with these services directly; the selected provider receives the technical requests and the mailbox data needed to provide the inbox. Direct browser requests may also expose your IP address, browser/device details and request metadata to that provider. Their own privacy terms, retention practices and infrastructure apply to information they process. The site also loads fonts from Google Fonts, which may receive technical connection data such as your IP address.'],
['Where data is stored and security boundaries','TachiMail does not claim to host a separate central database of your inbox messages. Mailbox data is handled by the external provider you are connected to, and browser preferences/session details stay in your browser storage. The website uses a sandboxed message-viewing approach, but this does not make a public temporary inbox confidential or guarantee the security practices of third-party providers. No website can promise absolute security.'],
['Expiry and automatic removal','TachiMail displays a countdown for the active inbox. The primary provider may supply an expiry time or TTL; if it does not, the current app uses an approximately one-hour fallback timer. The mail.tm and GuerrillaMail fallback sessions are also assigned an approximately one-hour timer by the app. When the countdown reaches zero, TachiMail stops polling and clears the active session from its interface and local active-session record. This is a website-session action—not proof that the provider has deleted the mailbox, message copies, logs or backups. Provider-side retention may be different and is controlled by that provider.'],
['Deleting your data','The Delete button clears the current inbox from the TachiMail interface and removes its locally remembered entry. For NenzMail, the app attempts to send a server-side delete request; the interface reports whether that request succeeded, but TachiMail cannot verify removal of every provider log or backup. For mail.tm and GuerrillaMail, the current app clears the local session but does not send a provider-side mailbox deletion request. If “Remember recent addresses” is enabled, replacing an inbox keeps the old session in the recent list and does not send the early NenzMail delete request; it remains available only until its displayed expiry or until you delete it from the recent-address workflow. Clearing browser site data removes local session records and preferences but does not delete provider-side mail.'],
['Cookies, tracking and remote images','The current app code uses LocalStorage and SessionStorage for the purposes described above; it does not implement an analytics or advertising cookie/tracker system. Google Fonts is an external resource. Images embedded in incoming emails are blocked by default until you choose to load them. If you load remote images, the image host or sender-controlled service may receive a request that can reveal technical information and may indicate that the email was opened.'],
['Your choices and safe use','Use temporary email only for low-risk sign-ups or one-time verification where you accept that the inbox is public and short-lived. Do not use it for banking, healthcare, work accounts, password recovery, identity documents or anything you may need to access later. You can avoid loading remote email images, change interface preferences, replace the inbox, or clear browser site data. You can also choose not to use TachiMail.'],
['Optional features on your device','Some features are optional and work only in your browser. Preferences (alerts, text size, shortcuts, reading options) are kept in LocalStorage under one key. If you turn on “Remember recent addresses”, up to five addresses, their expiry times and the session details needed to reopen them are also kept in LocalStorage until they expire or you clear the list; while this is on, replacing an inbox does not delete the old one early, so it stays with the mail provider until it expires (use Delete to remove it sooner). Notifications are optional, are shown only while the site is open in a tab, and never include verification codes. Messages you save or print are created on your device and are not uploaded. The QR code contains only the address and is generated in your browser. If your browser offers an install option on the hosted site, it may keep some website files on your device. Installation and offline caching depend on the manifest and service-worker files actually being deployed; this is not a backup of your inbox or messages.'],
['Report form and email delivery','The Report page currently creates a draft using your device’s email app (mailto); it does not submit a report to a TachiMail backend or store the report on TachiMail servers. The draft includes the report type, the details you write and any optional sender/address field. Your active temporary address is excluded unless you tick the optional checkbox. The Copy report details button copies the same draft text to your device clipboard. If you choose to send the email, your email app and email provider handle its delivery. This version cannot confirm whether a report was sent or received. Do not include passwords, verification codes or confidential message content.'],
['Reviews (only if enabled on this site)','If review submission is enabled, the review form sends the text you write, the name you choose to show (optional), your star rating, your language and the time to our review service. Please do not write personal information. Reviews are checked by us and only published after approval; you consent to publication when you submit. We do not store your IP address; to limit spam a short-lived scrambled (hashed) value is kept for up to 24 hours and then removed automatically. To have a review removed, contact us using the details on the Contact page.'],
['Policy changes and contact','This policy may change when the website or its providers change. The update date shown at the top of this page is the date of the latest policy revision. If you have a privacy question, use the Contact page on TachiMail. Please do not include passwords, private email contents or other sensitive information in a support message.']
],
note:'Important: TachiMail controls the website interface, not the independent mail-provider infrastructure. For provider-side retention, deletion requests or privacy terms, consult the provider you used.'
},
bn:{
eyebrow:'আপনার ডেটা সম্পর্কে পরিষ্কার ধারণা',title:'ইনবক্স অস্থায়ী—আপনার গোপনীয়তার ব্যাখ্যা নয়।',
intro:'TachiMail আপনার ব্রাউজারে কী করে, কোন বাইরের মেইল সার্ভিস ইনবক্স পরিচালনা করে, আপনার ডিভাইসে কী থাকতে পারে এবং ঠিকানার মেয়াদ শেষ হলে কী ঘটে—এই পেজে তা সহজভাবে ব্যাখ্যা করা হয়েছে। এখানে বর্তমান ওয়েবসাইটের আচরণ বর্ণনা করা হয়েছে; তৃতীয় পক্ষের নিয়ন্ত্রণে থাকা বিষয়ের নিশ্চয়তা দেওয়া হয়নি।',
meta:['TachiMail অ্যাকাউন্ট লাগে না','নিজস্ব মেইল আর্কাইভ নেই','সেশন কাউন্টডাউন প্রায় ১ ঘণ্টা'],
sections:[
['সংক্ষেপে','TachiMail হলো ব্রাউজার-ভিত্তিক অস্থায়ী ইমেইল ইন্টারফেস। এখানে TachiMail অ্যাকাউন্ট খুলতে হয় না। ওয়েবসাইটটি নিজে আপনার মেসেজ রাখার জন্য কেন্দ্রীয় মেইলবক্স ডেটাবেস চালায় না। অস্থায়ী ঠিকানা ও আসা মেইল বাইরের মেইল প্রোভাইডার পরিচালনা করে—তাই তাদের সিস্টেম ও প্রাইভেসি নীতিও গুরুত্বপূর্ণ।'],
['সাইট ব্যবহারের সময় কোন তথ্য ব্যবহৃত হয়','অস্থায়ী ইমেইল ঠিকানা, নির্বাচিত মেইল প্রোভাইডারের সাথে সংযোগের জন্য প্রয়োজনীয় ইনবক্স/সেশন তথ্য, প্রোভাইডার থেকে আসা মেসেজ এবং মেসেজ থেকে শনাক্ত করা OTP বা লিংক—এসব তথ্য অ্যাপ প্রক্রিয়া করে। ব্রাউজারে ভাষা, থিম ও কোড দেখানো/লুকানোর মতো ইন্টারফেস পছন্দও রাখা হয়। TachiMail আপনার ব্যক্তিগত ইমেইল ঠিকানা চায় না এবং প্রোফাইল তৈরি করায় না।'],
['তথ্য কী কাজে লাগে','অস্থায়ী ঠিকানা ও প্রোভাইডারের সেশন তথ্য দিয়ে ইনবক্স খোলা এবং নতুন মেইল দেখা হয়। মেসেজ পড়ার জন্য দেখানো হয়; কোড ও লিংক শনাক্ত করার কাজ ব্রাউজারেই চলে। বর্তমান কোড মেসেজের লেখা কোনো AI সার্ভিসে পাঠায় না এবং এতে অ্যানালিটিক্স বা বিজ্ঞাপনের ট্র্যাকার যুক্ত নেই।'],
['ইমেইলের লেখা ও মেসেজে প্রবেশাধিকার','আসা ইমেইল প্রোভাইডার থেকে আনা হয় এবং ইনবক্সে দেখানো হয়। স্মার্ট কোড শনাক্তকরণ ব্রাউজারে মেসেজ পরীক্ষা করে। মেসেজের মূল লেখা ও শনাক্ত করা কোড TachiMail-এর LocalStorage-এ সংরক্ষণ করা হয় না। তবে বাইরের প্রোভাইডারকে মেসেজ গ্রহণ ও দেখানোর জন্য নিজের সার্ভারে তা প্রক্রিয়া করতে হয় এবং সাময়িকভাবে রাখতে পারে। অস্থায়ী ঠিকানা যে কেউ জানলে ইনবক্স দেখার চেষ্টা করতে পারে—তাই একে ব্যক্তিগত ইনবক্স ভাববেন না, গোপনীয় যোগাযোগেও ব্যবহার করবেন না।'],
['ব্রাউজারে কী সংরক্ষিত থাকে','TachiMail সক্রিয় সেশনের রেকর্ড ও ইন্টারফেসের পছন্দ LocalStorage-এ রাখে। প্রোভাইডার অনুযায়ী সেশন রেকর্ডে অস্থায়ী ঠিকানা, মেয়াদ শেষ হওয়ার সময় এবং প্রোভাইডারের সেশন টোকেন থাকতে পারে। “সাম্প্রতিক ঠিকানা মনে রাখুন” চালু থাকলে সর্বোচ্চ পাঁচটি সাম্প্রতিক সেশন রেকর্ড—সেই ইনবক্স আবার খোলার প্রয়োজনীয় তথ্যসহ—মেয়াদ শেষ হওয়া বা আপনি সাম্প্রতিক তালিকা মুছে ফেলা পর্যন্ত এই ডিভাইসে থাকতে পারে। ভাষা, থিম, কোড লুকানো, সতর্কতা ও পড়ার সেটিংসও সংরক্ষিত হয়। বর্তমান ট্যাবে ইন্ট্রো স্প্ল্যাশ আগে দেখানো হয়েছে কি না, তা SessionStorage-এ রাখা হয়। মেসেজের মূল লেখা ও শনাক্ত করা OTP এই অ্যাপ-স্টোরেজ রেকর্ডে লেখা হয় না। ব্রাউজার থেকে সাইট ডেটা মুছলে স্থানীয় রেকর্ড ও পছন্দ মুছে যায়, তবে এতে মেইল প্রোভাইডারের কাছে ডিলিট অনুরোধ পাঠানো হয় না।'],
['বাইরের মেইল প্রোভাইডার ও অন্যান্য রিসোর্স','বর্তমান কোডে প্রধান মেইল প্রোভাইডার হিসেবে NenzMail (api.nenzmail.com) ব্যবহৃত হয়; বিকল্প হিসেবে mail.tm ও GuerrillaMail যুক্ত আছে। আপনার ব্রাউজার সরাসরি এসব সার্ভিসে অনুরোধ পাঠায়। ইনবক্স চালাতে নির্বাচিত প্রোভাইডার প্রয়োজনীয় সংযোগ-তথ্য ও মেইলবক্সের ডেটা পায়। ব্রাউজার থেকে সরাসরি অনুরোধ যাওয়ায় আপনার IP ঠিকানা, ব্রাউজার/ডিভাইসের বিবরণ এবং অনুরোধ-সংক্রান্ত তথ্যও সেই প্রোভাইডারের কাছে যেতে পারে। তারা যে তথ্য প্রক্রিয়া করে, তার ক্ষেত্রে তাদের নিজস্ব প্রাইভেসি নীতি, সংরক্ষণ-পদ্ধতি ও অবকাঠামো প্রযোজ্য। সাইটটি Google Fonts থেকেও ফন্ট লোড করে; ফন্ট সরবরাহের সংযোগে আপনার IP ঠিকানার মতো কারিগরি তথ্য তাদের কাছে যেতে পারে।'],
['ডেটা কোথায় থাকে এবং নিরাপত্তার সীমা','TachiMail আপনার ইনবক্স মেসেজের জন্য আলাদা কেন্দ্রীয় ডেটাবেস চালায় বলে দাবি করে না। মেইলবক্সের ডেটা ব্যবহৃত বাইরের প্রোভাইডারের কাছে থাকে, আর ব্রাউজারের সেশন ও পছন্দের তথ্য আপনার ডিভাইসের ব্রাউজার স্টোরেজে থাকে। ওয়েবসাইটে স্যান্ডবক্সড মেসেজ ভিউ ব্যবহার করা হলেও তাতে পাবলিক অস্থায়ী ইনবক্স গোপনীয় হয়ে যায় না এবং তৃতীয় পক্ষের নিরাপত্তা-পদ্ধতির নিশ্চয়তাও পাওয়া যায় না। কোনো ওয়েবসাইটই শতভাগ নিরাপত্তার প্রতিশ্রুতি দিতে পারে না।'],
['মেয়াদ শেষ ও স্বয়ংক্রিয় অপসারণ','TachiMail সক্রিয় ইনবক্সের জন্য একটি কাউন্টডাউন দেখায়। প্রধান প্রোভাইডার মেয়াদ শেষের সময় বা TTL দিলে অ্যাপ সেটি ব্যবহার করে; না দিলে বর্তমান কোড প্রায় এক ঘণ্টার একটি বিকল্প টাইমার ব্যবহার করে। mail.tm ও GuerrillaMail ব্যাকআপ সেশনের জন্যও অ্যাপ প্রায় এক ঘণ্টার টাইমার সেট করে। কাউন্টডাউন শূন্য হলে TachiMail পোলিং বন্ধ করে এবং ইন্টারফেস ও স্থানীয় সক্রিয়-সেশন রেকর্ড থেকে সেশন সরিয়ে দেয়। এটি ওয়েবসাইটের সেশন বন্ধ করার কাজ—প্রোভাইডারের সার্ভার থেকে মেইলবক্স, মেসেজের কপি, লগ বা ব্যাকআপ মুছে যাওয়ার প্রমাণ নয়। প্রোভাইডারের ডেটা রাখার সময় আলাদা হতে পারে এবং সেটি তাদের নিয়ন্ত্রণে।'],
['আপনার ডেটা মুছে ফেলার উপায়','Delete বাটন TachiMail-এর ইন্টারফেস থেকে বর্তমান ইনবক্স সরায় এবং স্থানীয়ভাবে মনে রাখা এন্ট্রি মুছে দেয়। NenzMail-এর ক্ষেত্রে অ্যাপ সার্ভারে ডিলিট অনুরোধ পাঠানোর চেষ্টা করে; অনুরোধ সফল হয়েছে কি না, ইন্টারফেস তা জানায়, তবে প্রোভাইডারের সব লগ বা ব্যাকআপ মুছে গেছে কি না TachiMail যাচাই করতে পারে না। mail.tm ও GuerrillaMail-এর ক্ষেত্রে বর্তমান অ্যাপ শুধু স্থানীয় সেশন সরায়; প্রোভাইডারের সার্ভারে মেইলবক্স মুছতে অনুরোধ পাঠায় না। “সাম্প্রতিক ঠিকানা মনে রাখুন” চালু থাকলে নতুন ইনবক্স নিলে পুরোনো সেশন সাম্প্রতিক তালিকায় থাকে এবং NenzMail-এ আগাম ডিলিট অনুরোধ পাঠানো হয় না; মেয়াদ শেষ হওয়া বা সাম্প্রতিক ঠিকানার তালিকা থেকে সেটি মুছে ফেলা পর্যন্ত এটি থাকতে পারে। ব্রাউজারের সাইট ডেটা মুছলে স্থানীয় সেশন ও পছন্দ মুছে যায়, কিন্তু প্রোভাইডারের সার্ভারের মেইল মুছে যায় না।'],
['কুকি, ট্র্যাকিং ও দূরবর্তী ছবি','বর্তমান অ্যাপ কোডে উপরে বলা কাজের জন্য LocalStorage ও SessionStorage ব্যবহৃত হয়; অ্যানালিটিক্স বা বিজ্ঞাপনের কুকি/ট্র্যাকার সিস্টেম নেই। Google Fonts একটি বাইরের রিসোর্স। ইমেইলের ভেতরে থাকা ছবি ডিফল্টভাবে ব্লক থাকে—আপনি লোড করতে চাইলে তবেই দেখানো হয়। দূরবর্তী ছবি লোড করলে ছবির হোস্ট বা প্রেরকের নিয়ন্ত্রিত সার্ভিসে অনুরোধ যেতে পারে; এতে কারিগরি তথ্য প্রকাশ পেতে পারে এবং মেইল খোলা হয়েছে কি না, তার ইঙ্গিতও মিলতে পারে।'],
['আপনার পছন্দ ও নিরাপদ ব্যবহার','শুধু কম ঝুঁকির সাইন-আপ বা একবারের ভেরিফিকেশনে অস্থায়ী ইমেইল ব্যবহার করুন—যেখানে ইনবক্সটি পাবলিক এবং স্বল্পমেয়াদি হওয়ার বিষয়টি আপনি মেনে নিচ্ছেন। ব্যাংকিং, স্বাস্থ্যসেবা, কাজের অ্যাকাউন্ট, পাসওয়ার্ড রিকভারি, পরিচয়পত্র বা পরে আবার দরকার হতে পারে এমন কোনো কাজে এটি ব্যবহার করবেন না। দূরবর্তী ছবি লোড না করা, ইন্টারফেসের পছন্দ বদলানো, নতুন ইনবক্স নেওয়া অথবা ব্রাউজারের সাইট ডেটা মুছে ফেলা—এসব আপনার নিয়ন্ত্রণে। চাইলে TachiMail ব্যবহার না-ও করতে পারেন।'],
['আপনার ডিভাইসের ঐচ্ছিক ফিচার','কিছু ফিচার ঐচ্ছিক এবং শুধু আপনার ব্রাউজারে কাজ করে। পছন্দগুলো (সতর্কতা, লেখার আকার, শর্টকাট, পড়ার সেটিং) LocalStorage-এর একটি কী-তে থাকে। “সাম্প্রতিক ঠিকানা মনে রাখুন” চালু করলে সর্বোচ্চ পাঁচটি ঠিকানা, তাদের মেয়াদ এবং আবার খোলার জন্য দরকারি সেশন তথ্য মেয়াদ শেষ না হওয়া পর্যন্ত বা আপনি তালিকা মুছে ফেলা পর্যন্ত LocalStorage-এ থাকে; এটি চালু থাকলে ইনবক্স বদলালে পুরনোটি আগেভাগে মুছে ফেলা হয় না, মেয়াদ শেষ না হওয়া পর্যন্ত মেইল প্রোভাইডারের কাছে থাকে (আগে মুছতে চাইলে Delete ব্যবহার করুন)। নোটিফিকেশন ঐচ্ছিক, সাইট কোনো ট্যাবে খোলা থাকলেই দেখানো হয়, এবং কখনও ভেরিফিকেশন কোড থাকে না। আপনি যে মেইল সেভ বা প্রিন্ট করেন তা আপনার ডিভাইসেই তৈরি হয়, আপলোড হয় না। QR কোডে শুধু ঠিকানা থাকে এবং তা আপনার ব্রাউজারেই তৈরি হয়। হোস্ট করা সাইটে ব্রাউজার ইনস্টল অপশন দিলে কিছু ওয়েবসাইট ফাইল ডিভাইসে রাখতে পারে। ইনস্টল ও অফলাইন ক্যাশ কাজ করবে কি না, তা Manifest ও Service Worker ফাইল বাস্তবে হোস্ট করা আছে কি না তার ওপর নির্ভর করে; এটি আপনার ইনবক্স বা মেইলের ব্যাকআপ নয়।'],
['রিপোর্ট ফর্ম ও ইমেইল পাঠানো','বর্তমান Report পেজ আপনার ডিভাইসের ইমেইল অ্যাপে একটি ড্রাফট তৈরি করে (mailto); এটি TachiMail-এর Backend-এ রিপোর্ট জমা দেয় না বা TachiMail-এর সার্ভারে রিপোর্ট সংরক্ষণ করে না। ড্রাফটে রিপোর্টের ধরন, আপনার লেখা বিবরণ এবং ঐচ্ছিক Sender/Address ফিল্ড থাকে। উপরের ঐচ্ছিক বক্সে টিক না দিলে আপনার সক্রিয় অস্থায়ী ইমেইল ঠিকানা যোগ হয় না। Copy report details বাটন একই ড্রাফটের লেখা আপনার ডিভাইসের Clipboard-এ কপি করে। আপনি ইমেইল পাঠালে আপনার ইমেইল অ্যাপ ও ইমেইল প্রোভাইডার সেটি পাঠায়। এই সংস্করণে রিপোর্ট পাঠানো বা পাওয়া হয়েছে কি না নিশ্চিত করার ব্যবস্থা নেই। পাসওয়ার্ড, ভেরিফিকেশন কোড বা গোপন মেসেজের লেখা দেবেন না।'],
['রিভিউ (শুধু এই সাইটে চালু থাকলে)','রিভিউ জমা দেওয়ার সুবিধা চালু থাকলে ফর্মটি আপনার লেখা টেক্সট, আপনার দেওয়া নাম (ঐচ্ছিক), স্টার রেটিং, ভাষা ও সময় আমাদের রিভিউ সার্ভিসে পাঠায়। অনুগ্রহ করে ব্যক্তিগত তথ্য লিখবেন না। রিভিউ আমরা যাচাই করি এবং অনুমোদনের পরেই প্রকাশ করি; জমা দেওয়ার মাধ্যমে আপনি প্রকাশে সম্মতি দেন। আমরা আপনার IP ঠিকানা সংরক্ষণ করি না; স্প্যাম ঠেকাতে একটি স্বল্পস্থায়ী এলোমেলো (হ্যাশ করা) মান সর্বোচ্চ ২৪ ঘণ্টা রাখা হয়, তারপর স্বয়ংক্রিয়ভাবে মুছে যায়। রিভিউ মুছতে চাইলে যোগাযোগ পেজের তথ্য দিয়ে আমাদের জানান।'],
['নীতিমালার পরিবর্তন ও যোগাযোগ','ওয়েবসাইট বা এর প্রোভাইডার পরিবর্তিত হলে এই নীতিমালাও পরিবর্তিত হতে পারে। পেজের ওপরে দেখানো আপডেট তারিখটি সর্বশেষ নীতিমালা সংশোধনের তারিখ। গোপনীয়তা নিয়ে প্রশ্ন থাকলে TachiMail-এর Contact পেজ ব্যবহার করুন। সাপোর্ট মেসেজে পাসওয়ার্ড, ব্যক্তিগত ইমেইলের লেখা বা অন্য সংবেদনশীল তথ্য দেবেন না।']
],
note:'গুরুত্বপূর্ণ: TachiMail ওয়েবসাইটের ইন্টারফেস নিয়ন্ত্রণ করে, স্বাধীন মেইল-প্রোভাইডারের সার্ভার নয়। প্রোভাইডারের ডেটা সংরক্ষণ, মুছে ফেলা বা প্রাইভেসি নীতির জন্য আপনি যে প্রোভাইডার ব্যবহার করেছেন, তার নীতিমালা দেখুন।'
}};
let privacyListenerController=null;
function renderPrivacyPolicy(){
 if(privacyListenerController)privacyListenerController.abort();
 privacyListenerController=new AbortController();
 const listenerSignal=privacyListenerController.signal;
 const p=PRIVACY_POLICY[lang]||PRIVACY_POLICY.en,root=$('lg-privacy');
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const links=p.sections.map((s,i)=>`<a href="#privacy-${i+1}" data-privacy-link="${i+1}"><span>${String(i+1).padStart(2,'0')}</span>${esc(s[0])}</a>`).join('');
 const sections=p.sections.map((s,i)=>`<article class="privacy-section" id="privacy-${i+1}" style="--delay:${Math.min(i,7)*45}ms"><div class="privacy-section-head"><span class="privacy-number">${String(i+1).padStart(2,'0')}</span><h3>${esc(s[0])}</h3></div><p>${esc(s[1])}</p></article>`).join('');
 root.innerHTML=`<div class="privacy-shell"><aside class="privacy-nav"><div class="privacy-kicker">${esc(p.eyebrow)}</div><h2>${esc(t('priv_onpage'))}</h2><nav class="privacy-nav-links">${links}</nav><div class="privacy-progress"><span id="privacy-progress-fill"></span></div></aside><div class="privacy-main"><header class="privacy-intro"><div class="privacy-kicker">TACHIMAIL · PRIVACY</div><h2>${esc(p.title)}</h2><p>${esc(p.intro)}</p><div class="privacy-meta">${p.meta.map(x=>`<span>${esc(x)}</span>`).join('')}</div></header>${sections}<div class="privacy-note">${esc(p.note)}</div></div></div>`;
 const nav=[...root.querySelectorAll('[data-privacy-link]')],fill=$('privacy-progress-fill');
 const update=()=>{const max=document.documentElement.scrollHeight-innerHeight; if(fill)fill.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';let current=1;for(let i=1;i<=p.sections.length;i++){const el=$('privacy-'+i);if(el&&el.getBoundingClientRect().top<innerHeight*.42)current=i;}nav.forEach(a=>a.classList.toggle('active',Number(a.dataset.privacyLink)===current));};
 nav.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const target=$('privacy-'+a.dataset.privacyLink);if(target){target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});history.replaceState(null,'','#/privacy');}},{signal:listenerSignal}));
 let privacyTick=false;const onPrivacyScroll=()=>{if(privacyTick)return;privacyTick=true;requestAnimationFrame(()=>{privacyTick=false;update()})};
 window.addEventListener('scroll',onPrivacyScroll,{passive:true,signal:listenerSignal});
 window.addEventListener('resize',onPrivacyScroll,{passive:true,signal:listenerSignal});update();
}

function applyLang(){document.documentElement.lang=lang;document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 $('bLang').textContent=t('lang');if($('skip'))$('skip').textContent=t('skip');
 $('inboxSearch').placeholder=t('search_mail');$('inboxSearch').setAttribute('aria-label',t('search_mail'));$('addr').setAttribute('aria-label',t('h_title'));$('bCopy').setAttribute('aria-label',t('copy'));$('bGen').setAttribute('aria-label',t('gen'));$('bDel').setAttribute('aria-label',t('del'));
 $('inboxFilter').options[0].textContent=t('filter_all');$('inboxFilter').options[1].textContent=t('filter_unread');$('inboxFilter').options[2].textContent=t('filter_read');$('inboxFilter').options[3].textContent=t('filter_code');$('inboxFilter').setAttribute('aria-label',t('filter_label'));[['bLang','a_lang'],['bMenu','a_menu'],['bBack','a_back'],['bRep','a_rep']].forEach(([i,k])=>$(i).setAttribute('aria-label',t(k)));$('bTheme').setAttribute('aria-label',t(document.documentElement.dataset.theme==='dark'?'a_light':'a_dark'));
 $('fgrid').innerHTML=t('feat').map(f=>`<div class="card rv"><div class="ic"><svg class="i" data-ic="${f[0]}"></svg></div><h2 class="sh">${f[1]}</h2><p>${f[2]}</p></div>`).join('');
 $('tl').innerHTML=t('hist').map(h=>`<div class="card it rv"><span class="tag">${h[0]}</span><h2 class="sh">${h[1]}</h2><p>${h[2]}</p></div>`).join('');
 const faqItems=t('faq');
 $('faq').innerHTML=`<div class="faq-tools"><label class="faq-search-wrap"><svg class="i" data-ic="search" viewBox="0 0 24 24" aria-hidden="true">${IC.search}</svg><input id="faqSearch" type="search" autocomplete="off" placeholder="${esc(t('faq_ph'))}" aria-label="${esc(t('faq_aria'))}"></label><span class="faq-count" id="faqCount"></span></div><div class="faq-groups" id="faqGroups">${[...new Set(faqItems.map(q=>q[0]))].map((cat,ci)=>`<section class="faq-group"><div class="faq-group-head"><span class="faq-group-no">${String(ci+1).padStart(2,'0')}</span><h2>${cat}</h2></div><div class="faq-list">${faqItems.filter(q=>q[0]===cat).map((q,i)=>`<details class="faq-item rv"><summary><span>${q[1]}</span><i aria-hidden="true"><svg class="i" viewBox="0 0 24 24">${IC.plus}</svg></i></summary><p>${q[2]}</p></details>`).join('')}</div></section>`).join('')}</div><p class="faq-empty" id="faqEmpty" hidden>${esc(t('faq_none'))}</p>`;
 const faqSearch=$('faqSearch'),faqCount=$('faqCount');
 const filterFaq=()=>{const term=faqSearch.value.trim().toLocaleLowerCase();let shown=0;$('faqGroups').querySelectorAll('.faq-group').forEach(group=>{let groupShown=0;group.querySelectorAll('.faq-item').forEach(item=>{const match=!term||item.textContent.toLocaleLowerCase().includes(term);item.hidden=!match;if(match){shown++;groupShown++;}});group.hidden=groupShown===0;});faqCount.textContent=t('faq_count').replace('{n}',shown);$('faqEmpty').hidden=shown!==0;};
 faqSearch.addEventListener('input',filterFaq);filterFaq();
 $('faqGroups').querySelectorAll('.faq-item').forEach(item=>item.addEventListener('toggle',()=>{if(item.open)$('faqGroups').querySelectorAll('.faq-item').forEach(other=>{if(other!==item)other.open=false;});}));
 $('lg-terms').innerHTML=t('terms').map(b=>`<div class="blk rv"><h2 class="sh">${b[0]}</h2><p>${b[1]}</p></div>`).join('');renderPrivacyPolicy();
 {const _chips=$('chips');if(_chips)_chips.innerHTML=t('chips').map(c=>`<span>${c}</span>`).join('')}
 $('rtype').innerHTML=['spam','bug','other'].map(k=>`<option value="${k}">${t('t_'+k)}</option>`).join('');
 buildGen();renderSmart();renderHist();if(S)$('addr').textContent=S.address;else $('addr').textContent=busy?t('creating'):expiredState?t('expired'):t('noinbox');
 $('list').setAttribute('aria-label',t('inbox'));document.querySelectorAll('[data-ai]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ai)));renderWhy();renderFaqPreview();icons();render();observe();renderHomeReviews();if(openId)openMsg(openId,true)}
$('bLang').onclick=()=>{lang=lang==='en'?'bn':'en';store.set('tm_lang',lang);applyLang()};

function toast(m,e){while($('toasts').children.length>=3)$('toasts').firstElementChild.remove();const x=document.createElement('div');x.className='t'+(e?' e':'');x.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+(e?IC.alert:IC.check)+'</svg><span></span>';x.lastChild.textContent=m;$('toasts').appendChild(x);setTimeout(()=>x.remove(),2800)}
function status(m,e){const s=$('stat');if(e&&m){s.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+IC.alert+'</svg><span></span>';s.lastChild.textContent=m}else s.textContent=m||'';s.className='stat'+(e?' e':'');delete s.dataset.pe}
async function copy(v,m){let ok=false;try{await navigator.clipboard.writeText(v);ok=true}catch(e){const a=document.createElement('textarea');a.value=v;a.setAttribute('readonly','');a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{ok=document.execCommand('copy')}catch(_){}a.remove()}ok?toast(m):toast(t('copyfail'),true);if(lastBtn&&Date.now()-lastBtnAt<2500)flashIcon(lastBtn,ok?'ok':'err');return ok}

/* theme */
function setTheme(d){document.documentElement.dataset.theme=d?'dark':'light';store.set('tm_dark',d);$('bTheme').innerHTML=`<svg class="i" data-ic="${d?'sun':'moon'}" viewBox="0 0 24 24">${IC[d?'sun':'moon']}</svg>`;$('bTheme').setAttribute('aria-label',t(d?'a_light':'a_dark'))}
setTheme(store.get('tm_dark',matchMedia('(prefers-color-scheme:dark)').matches));
$('bTheme').onclick=()=>{setTheme(document.documentElement.dataset.theme!=='dark');const b=$('bTheme');b.classList.remove('swap');void b.offsetWidth;b.classList.add('swap')};
$('bMenu').innerHTML=`<svg class="i" data-ic="menu" viewBox="0 0 24 24">${IC.menu}</svg>`;
$('bMenu').onclick=()=>$('links').classList.toggle('open');


function buildGen(){const m=document.querySelector('main');
 PGKEYS.forEach(k=>{let s=document.getElementById('p-'+k);if(!s){s=document.createElement('section');s.className='page';s.id='p-'+k;s.innerHTML=`<div class="ph1"><div class="wrap"><h1></h1><p class="lead"></p></div></div><div class="wrap body"></div>`;m.appendChild(s)}
  const d=t('pg')[k];s.querySelector('h1').textContent=t('n_'+k);s.querySelector('.lead').textContent=d[0];
  s.querySelector('.body').innerHTML=d[1].map(b=>`<div class="blk rv"><h3>${esc(b[0])}</h3><p>${esc(b[1])}</p></div>`).join('')});
 $('toolg').innerHTML=TOOLS.map(x=>`<div class="card rv"><div class="ic"><svg class="i" data-ic="${x.i}"></svg></div><h3>${x.n}</h3><p>${t(x.d)}</p>${x.u?`<p style="margin-top:12px"><a class="btn s" href="${x.u}" ${x.u[0]==='#'?'':'target="_blank" rel="noopener"'}>${t('tl_open')}</a></p>`:''}</div>`).join('')}
const HOME_REVIEW_DATA={
 en:[
  {n:'Ariya R.',c:'Bangladesh',f:'🇧🇩',i:'AR',m:'The layout feels simple and easy to understand. I can find the temporary inbox without searching through lots of menus.',g:'linear-gradient(135deg,var(--brand-d,#16339A),var(--brand))'},
  {n:'Noah K.',c:'United States',f:'🇺🇸',i:'NK',m:'A useful option for one-time sign-ups. The inbox view is clean, and the expiry reminder makes the temporary nature clear.',g:'linear-gradient(135deg,var(--brand-d,#16339A),var(--brand))'},
  {n:'Maya S.',c:'United Kingdom',f:'🇬🇧',i:'MS',m:'I like that the important actions are easy to spot. The bilingual interface is a thoughtful touch.',g:'linear-gradient(135deg,var(--brand-d,#16339A),var(--brand))'},
  {n:'Rafi H.',c:'India',f:'🇮🇳',i:'RH',m:'A straightforward experience for low-risk verification emails. The safety reminders are helpful too.',g:'linear-gradient(135deg,var(--brand-d,#16339A),var(--brand))'},
  {n:'Lina M.',c:'Canada',f:'🇨🇦',i:'LM',m:'The design is tidy on a phone, and I can read incoming messages without a complicated setup.',g:'linear-gradient(135deg,var(--brand-d,#16339A),var(--brand))'},
  {n:'Elias W.',c:'Germany',f:'🇩🇪',i:'EW',m:'A neat lightweight tool for temporary messages. I appreciate the clear note that it is not for sensitive accounts.',g:'linear-gradient(135deg,var(--brand-d,#16339A),var(--brand))'}
 ],
 bn:[
  {n:'আরিয়া আর.',c:'বাংলাদেশ',f:'🇧🇩',i:'আ',m:'ডিজাইনটি সহজ এবং পরিষ্কার। অনেক মেনু ঘাঁটাঘাঁটি না করেই অস্থায়ী ইনবক্স খুঁজে পাওয়ার মতো করে সাজানো।',g:'linear-gradient(135deg,var(--brand-d,#16339A),var(--brand))'},
  {n:'নোয়াহ কে.',c:'যুক্তরাষ্ট্র',f:'🇺🇸',i:'নো',m:'একবারের সাইন-আপের জন্য কাজে লাগতে পারে। ইনবক্সটি পরিচ্ছন্ন, আর মেয়াদ শেষ হওয়ার সময়টিও পরিষ্কারভাবে বোঝা যায়।',g:'linear-gradient(135deg,var(--brand-d,#16339A),var(--brand))'},
  {n:'মায়া এস.',c:'যুক্তরাজ্য',f:'🇬🇧',i:'মা',m:'গুরুত্বপূর্ণ বাটনগুলো সহজে চোখে পড়ে। বাংলা ও ইংরেজি—দুই ভাষার সুবিধাটিও ভালো উদ্যোগ।',g:'linear-gradient(135deg,var(--brand-d,#16339A),var(--brand))'},
  {n:'রাফি এইচ.',c:'ভারত',f:'🇮🇳',i:'র',m:'স্বল্প-ঝুঁকির ভেরিফিকেশন মেইলের জন্য ব্যবহারটি সহজবোধ্য। নিরাপত্তার পরামর্শগুলোও কাজে লাগে।',g:'linear-gradient(135deg,var(--brand-d,#16339A),var(--brand))'},
  {n:'লিনা এম.',c:'কানাডা',f:'🇨🇦',i:'লি',m:'মোবাইলেও ডিজাইনটি পরিপাটি লাগে। জটিল সেটআপ ছাড়াই আসা মেসেজ পড়ার ব্যবস্থা আছে।',g:'linear-gradient(135deg,var(--brand-d,#16339A),var(--brand))'},
  {n:'এলিয়াস ডব্লিউ.',c:'জার্মানি',f:'🇩🇪',i:'এ',m:'অস্থায়ী মেসেজের জন্য হালকা ও গোছানো একটি টুল। সংবেদনশীল অ্যাকাউন্টে ব্যবহার না করার সতর্কতাটি ভালো লেগেছে।',g:'linear-gradient(135deg,var(--brand-d,#16339A),var(--brand))'}
 ]
};
let homeReviewIndex=0,homeReviewTimer=null,reviewsVisible=true,reviewsPer=0;
function renderHomeReviews(force){
 const root=$('reviewCards');if(!root)return;
 if(typeof rvSync==='function')rvSync();
 const data=(typeof REAL_REVIEWS!=='undefined'&&REAL_REVIEWS.length)?REAL_REVIEWS:(HOME_REVIEW_DATA[lang]||HOME_REVIEW_DATA.en);
 const mobile=matchMedia('(max-width:560px)').matches,tablet=matchMedia('(max-width:900px)').matches;
 const per=mobile?1:tablet?2:3;const pages=Math.ceil(data.length/per);
 if(per!==reviewsPer){homeReviewIndex=Math.floor(homeReviewIndex*(reviewsPer||per)/per);reviewsPer=per}
 homeReviewIndex=((homeReviewIndex%pages)+pages)%pages;
 const start=homeReviewIndex*per;
 root.innerHTML=data.slice(start,start+per).map(r=>r.ts?realCard(r):`<article class="review-card"><p class="review-card-quote">“${esc(r.m)}”</p><div class="review-person"><span class="review-avatar" aria-hidden="true">${esc(r.i)}</span><span class="review-person-meta"><span class="review-person-name">${esc(r.n)}</span><span class="review-person-country">${r.f} ${esc(r.c)}</span></span></div><span class="review-sample-tag">${esc(t('rv_sample'))}</span></article>`).join('');
 $('reviewPrev').setAttribute('aria-label',t('rv_prev'));$('reviewNext').setAttribute('aria-label',t('rv_next'));
 $('reviewDots').setAttribute('aria-label',t('rv_pages'));
 $('reviewDots').innerHTML=Array.from({length:pages},(_,i)=>`<button class="review-dot ${i===homeReviewIndex?'active':''}" type="button" data-review-page="${i}" aria-label="${esc(t('rv_page').replace('{n}',i+1))}"${i===homeReviewIndex?' aria-current="true"':''}></button>`).join('');
 $('reviewDots').querySelectorAll('button').forEach(b=>b.onclick=()=>{homeReviewIndex=Number(b.dataset.reviewPage);renderHomeReviews();restartHomeReviewTimer()});
}
function restartHomeReviewTimer(){clearInterval(homeReviewTimer);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)homeReviewTimer=setInterval(()=>{if(document.hidden||!reviewsVisible||!$('p-home').classList.contains('on'))return;homeReviewIndex++;renderHomeReviews()},6500)}
$('reviewPrev').onclick=()=>{homeReviewIndex--;renderHomeReviews();restartHomeReviewTimer()};
$('reviewNext').onclick=()=>{homeReviewIndex++;renderHomeReviews();restartHomeReviewTimer()};
$('homeReviews').addEventListener('mouseenter',()=>clearInterval(homeReviewTimer));
$('homeReviews').addEventListener('mouseleave',restartHomeReviewTimer);
$('homeReviews').addEventListener('focusin',()=>clearInterval(homeReviewTimer));
$('homeReviews').addEventListener('focusout',restartHomeReviewTimer);
addEventListener('resize',()=>{const p=matchMedia('(max-width:560px)').matches?1:matchMedia('(max-width:900px)').matches?2:3;if(p!==reviewsPer)renderHomeReviews()});

let statusChecking=false;
function statusRow(key,result){return `<div class="blk st rv in" style="margin-bottom:10px"><span class="dot ${result.c||'warn'}" aria-hidden="true"></span><span class="status-copy"><b>${esc(t(key))}</b><small>${esc(result.d||'')}</small></span><span class="status-result">${esc(result.s||t('st_unverified'))}</span></div>`;}
function unverifiedResult(detail){return{c:'warn',s:t('st_unverified'),d:detail||t('st_unverified_detail')}}
async function checkCurrentProvider(mode){
 if(!S||S.mode!==mode||Number(S.expires)<=Date.now())return{c:'warn',s:t('st_not_tested'),d:t('st_no_session')};
 const address=S.address;
 try{
  if(mode==='nz'){
   const r=await fetch(API+'/api/inbox/'+encodeURIComponent(address)+'/emails',{signal:sig(8000),headers:{Accept:'application/json'}});
   if(r.status===404)return{c:'warn',s:t('st_not_found'),d:t('st_not_found_detail')};
   if(!r.ok)return{c:r.status>=500?'bad':'warn',s:r.status===429?t('st_rate_limited'):r.status>=500?t('st_server_error'):t('st_http_error')+' ('+r.status+')',d:t('st_unverified_detail')};
   const data=await r.json();const list=Array.isArray(data)?data:(data&&(data.emails||data.messages));
   if(!Array.isArray(list))return unverifiedResult(t('st_unverified_detail'));
   if(!S||S.address!==address)return unverifiedResult(t('st_unverified_detail'));
   return{c:'ok',s:t('st_inbox_ok'),d:t('st_inbox_count').replace('{n}',list.length)};
  }
  if(mode==='tm'){
   const data=await tm('/messages?page=1');const list=data&&data['hydra:member'];
   if(!Array.isArray(list))return unverifiedResult(t('st_unverified_detail'));
   if(!S||S.address!==address)return unverifiedResult(t('st_unverified_detail'));
   return{c:'ok',s:t('st_inbox_ok'),d:t('st_inbox_count').replace('{n}',list.length)};
  }
  if(mode==='gm'){
   const data=await gm({f:'check_email',seq:0});
   if(!data||!Array.isArray(data.list))return unverifiedResult(t('st_unverified_detail'));
   if(!S||S.address!==address)return unverifiedResult(t('st_unverified_detail'));
   return{c:'ok',s:t('st_inbox_ok'),d:t('st_inbox_count').replace('{n}',data.list.length)};
  }
 }catch(e){
  if(e&&e.status===404)return{c:'warn',s:t('st_not_found'),d:t('st_not_found_detail')};
  if(e&&e.status===429)return{c:'warn',s:t('st_rate_limited'),d:t('st_unverified_detail')};
  if(e&&e.status>=500)return{c:'bad',s:t('st_server_error'),d:t('st_unverified_detail')};
  return unverifiedResult(t('st_unverified_detail'));
 }
 return unverifiedResult(t('st_unverified_detail'));
}
async function checkMailTm(){
 try{
  const r=await fetch(TM+'/domains',{signal:sig(8000),headers:{Accept:'application/json'}});
  if(!r.ok)return{c:r.status>=500?'bad':'warn',s:r.status===429?t('st_rate_limited'):r.status>=500?t('st_server_error'):t('st_http_error')+' ('+r.status+')',d:t('st_unverified_detail')};
  const data=await r.json();const domains=data&&(data['hydra:member']||data);if(!Array.isArray(domains))return unverifiedResult(t('st_unverified_detail'));
  const active=domains.filter(x=>x&&x.isActive).length;
  if(!active)return{c:'warn',s:t('st_tm_empty'),d:t('st_tm_empty_detail')};
  let result={c:'ok',s:t('st_tm_ok'),d:t('st_tm_detail').replace('{n}',active)};
  if(S&&S.mode==='tm'&&Number(S.expires)>Date.now()){
   const inbox=await checkCurrentProvider('tm');
   if(inbox.c!=='ok')result={c:inbox.c,s:inbox.s,d:result.d+' '+inbox.d};
   else result.d+=' '+inbox.d;
  }
  return result;
 }catch(e){
  if(e&&e.status===429)return{c:'warn',s:t('st_rate_limited'),d:t('st_unverified_detail')};
  if(e&&e.status>=500)return{c:'bad',s:t('st_server_error'),d:t('st_unverified_detail')};
  return unverifiedResult(t('st_unverified_detail'));
 }
}
async function checkStatus(){
 if(statusChecking)return;statusChecking=true;
 const button=$('bChk');if(button){button.disabled=true;button.classList.add('busy')}
 const rows=[
  ['st_site',async()=>{const ok=!!($('p-home')&&$('bGen')&&$('addr')&&$('list')&&$('reader'));return ok?{c:'ok',s:t('st_page_ok'),d:t('st_page_detail')}:{c:'bad',s:t('st_server_error'),d:t('st_unverified_detail')}}],
  ['st_mt',async()=>checkCurrentProvider('nz')],
  ['st_tm',checkMailTm],
  ['st_gm',async()=>checkCurrentProvider('gm')]
 ];
 const output=await Promise.all(rows.map(async row=>{try{return await row[1]()}catch(e){return unverifiedResult(t('st_unverified_detail'))}}));
 $('stl').innerHTML=rows.map((row,i)=>statusRow(row[0],output[i])).join('');
 const meta=$('stMeta');if(meta)meta.textContent=t('st_last')+': '+new Date().toLocaleString(lang==='bn'?'bn-BD':'en-US');
 statusChecking=false;if(button){button.disabled=false;button.classList.remove('busy')}
}
$('bChk').onclick=checkStatus;
$('bMore').onclick=e=>{e.stopPropagation();$('more').classList.toggle('open')};
document.addEventListener('click',e=>{if(!e.target.closest('#more'))$('more').classList.remove('open')});

/* router */
if('scrollRestoration' in history)history.scrollRestoration='manual';
const TM_PATHS={"home": "/", "about": "/about/", "features": "/services/", "faq": "/faq/", "contact": "/contact/", "privacy": "/privacy/", "terms": "/terms/"};
function tmPathKey(){const p=location.pathname.replace(/index\.html$/,'');const e=Object.entries(TM_PATHS).find(([k,v])=>v===p||v.slice(0,-1)===p);return e?e[0]:null}
function tmMeta(id){const m=(window.TM_META||{})[id];const set=(sel,attr,val)=>{const e=document.querySelector(sel);if(e&&val)e.setAttribute(attr,val)};
 const url='https://tachimail.web.app'+(TM_PATHS[id]||'/');
 document.title=m?m.t:((document.getElementById('p-'+id)&&(document.querySelector('#p-'+id+' h1')||{}).textContent||'TachiMail').trim()+' | TachiMail');
 set('link[rel=canonical]','href',url);set('meta[property="og:url"]','content',url);
 if(m){set('meta[name=description]','content',m.d);set('meta[property="og:title"]','content',m.t);set('meta[property="og:description"]','content',m.d);set('meta[name="twitter:title"]','content',m.t);set('meta[name="twitter:description"]','content',m.d)}
 const r=document.querySelector('meta[name=robots]');if(r)r.setAttribute('content',(TM_PATHS[id]||id==='home')?'index,follow,max-image-preview:large':'noindex,follow')}
function route(){let p=location.hash.startsWith('#/')?location.hash.slice(2):'';if(!p)p=tmPathKey()||'home';
 if(location.hash.startsWith('#/')&&TM_PATHS[p]&&location.pathname!==TM_PATHS[p]){try{history.replaceState(null,'',TM_PATHS[p])}catch(e){}}
 const id=document.body.dataset.notfound?'404':(document.getElementById('p-'+p)?p:'404');tmMeta(id);
 document.querySelectorAll('.page').forEach(s=>s.classList.toggle('on',s.id==='p-'+id));
 document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('on',a.dataset.p===id));
 $('links').classList.remove('open');$('more').classList.remove('open');window.scrollTo({top:0,left:0,behavior:'instant'});if(id==='report')$('rIncludeAddress').checked=false;if(id==='status')checkStatus();observe();if(pendingGoto){const g=pendingGoto;pendingGoto=null;requestAnimationFrame(()=>scrollToId(g))}}
addEventListener('hashchange',route);addEventListener('popstate',()=>{if(!location.hash)route()});
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest&&e.target.closest('a[href^="/"]');if(!a||a.hasAttribute('data-goto')||a.target==='_blank'||a.hasAttribute('download'))return;
 const u=new URL(a.href);if(u.origin!==location.origin)return;const k=Object.keys(TM_PATHS).find(k=>TM_PATHS[k]===u.pathname);if(!k)return;e.preventDefault();$('links').classList.remove('open');
 if(location.pathname!==u.pathname||location.hash){try{history.pushState(null,'',u.pathname)}catch(x){location.href=u.pathname;return}}route()});
let io;function observe(){if(!('IntersectionObserver' in window)){document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));return}
 io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('.page.on .rv:not(.in)').forEach((e,i)=>{e.style.transitionDelay=(i%4)*70+'ms';io.observe(e)})}
(function(){const h=$('hero');if(!h)return;const placements=[{x:8,y:24,size:34,duration:12,delay:-2},{x:28,y:72,size:27,duration:14,delay:-6},{x:68,y:18,size:31,duration:13,delay:-4},{x:88,y:68,size:36,duration:15,delay:-8}];placements.forEach(p=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 48 41');s.setAttribute('class','logo fl');s.setAttribute('aria-hidden','true');s.innerHTML='<rect x="3" y="3" width="42" height="35" rx="8"/><path d="M10 11l14 8 14-8M10 20l28 13M38 20L10 33"/>';s.style.cssText=`width:${p.size}px;height:${p.size*.85}px;left:${p.x}%;top:${p.y}%;animation-duration:${p.duration}s;animation-delay:${p.delay}s`;h.appendChild(s)})})();

/* Responsive splash: desktop gets its own full-screen branded service animation; mobile retains the original video. */
(function(){const sp=$('splash'),v=$('sv'),skip=$('skip');if(!sp)return;let done=false;const desktop=window.matchMedia('(min-width:941px)').matches;try{if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){sp.remove();return}}catch(e){}const end=()=>{if(done)return;done=true;sp.classList.add('out');setTimeout(()=>{sp.remove();if(window.__tmForceHomeTop){window.__tmForceHomeTop();requestAnimationFrame(window.__tmForceHomeTop)}},800)};
 if(skip)skip.onclick=end;
 if(desktop){const desktopTimer=setTimeout(end,4200);if(skip)skip.onclick=()=>{clearTimeout(desktopTimer);end()};return}
 v.onended=end;v.onerror=end;setTimeout(end,7500);
 const p=v.play();if(p&&p.catch)p.catch(()=>setTimeout(end,2500))})();

/* mail engine: NenzMail first for Generate, mail.tm and GuerrillaMail as backups */
const API='https://api.nenzmail.com',TM='https://api.mail.tm';
let S=null,timer=null,tick=null,seen=new Set(),first=true,msgs=[],openId=null,cur=null,busy=false,tsMap={},SM=null,SMP=false,AN={},qrun=false,expiredState=false;
const rnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'abcdefghjkmnpqrstuvwxyz23456789'[b%31]).join('');
const sig=ms=>{try{if(AbortSignal.timeout)return AbortSignal.timeout(ms)}catch(e){}const c=new AbortController();setTimeout(()=>c.abort(),ms);return c.signal};
const sigAny=(ext,ms)=>{const tt=sig(ms);try{if(AbortSignal.any)return AbortSignal.any([ext,tt])}catch(e){}const c=new AbortController(),f=()=>c.abort();if(ext.aborted||tt.aborted)c.abort();else{ext.addEventListener('abort',f,{once:true});tt.addEventListener('abort',f,{once:true})}return c.signal};
async function http(base,path,o={}){const r=await fetch(base+path,{...o,signal:o.signal?sigAny(o.signal,12000):sig(12000)});if(!r.ok){const e=new Error('HTTP '+r.status);e.status=r.status;throw e}const x=await r.text();try{return JSON.parse(x)}catch(e){return x}}
const api=(p,o)=>http(API,p,o);
function tm(path,o={}){const h={'Content-Type':'application/json'};if(S&&S.mode==='tm'&&S.token)h.Authorization='Bearer '+S.token;return http(TM,path,{...o,headers:h})}
function gm(p){return new Promise((res,rej)=>{const cb='gm'+rnd(8),s=document.createElement('script');const end=()=>{clearTimeout(x);delete window[cb];s.remove()};const x=setTimeout(()=>{end();rej(new Error('timeout'))},12000);window[cb]=d=>{end();res(d)};s.onerror=()=>{end();rej(new Error('network'))};const q=new URLSearchParams({...p,ip:'127.0.0.1',agent:'tachimail',callback:cb});if(S&&S.mode==='gm'&&S.token)q.set('sid_token',S.token);s.src='https://api.guerrillamail.com/ajax.php?'+q;document.head.appendChild(s)})}
function parseFrom(s){s=String(s||'');const m=s.match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/);return m?{name:m[1].trim(),addr:m[2].trim()}:{name:'',addr:s.trim()}}
function stopTimers(){clearInterval(timer);clearInterval(tick)}
function expireCurrent(){
 if(!S||expiredState)return;
 expiredState=true;stopTimers();store.set('tm_session',null);S=null;tmEmit('tm:session-end');
 msgs=[];seen.clear();AN={};closeReader();$('exp').textContent='';render();
 $('addr').textContent=t('expired');status('');toast(t('expired'),true);
}
function countdown(){tickOtp();const ring=$('timerRing'),wrap=$('expiryWrap');if(!S){$('exp').textContent='';if(ring)ring.style.setProperty('--progress','0%');if(wrap){wrap.classList.remove('warning');wrap.style.display='none'}return false}const left=Number(S.expires)-Date.now();
 if(!Number.isFinite(left)||left<=0){expireCurrent();return false}
 const m=Math.floor(left/60000),s=Math.floor(left%60000/1000),pct=Math.max(0,Math.min(100,left/3600000*100));
 $('exp').textContent=t('exp')+' '+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
 if(ring)ring.style.setProperty('--progress',pct.toFixed(2)+'%');if(wrap){wrap.style.display='flex';wrap.classList.toggle('warning',left<=5*60000)}return true}
function start(){$('addr').textContent=S.address;expiredState=false;store.set('tm_session',S);rcPush(S);stopTimers();first=true;seen.clear();FRESH.clear();tsMap={};AN={};msgs=[];tmEmit('tm:session-end');tmEmit('tm:session-start');render();closeReader();poll();timer=setInterval(poll,8000);if(countdown())tick=setInterval(countdown,1000)}
async function create(){if(busy)return;busy=true;expiredState=false;$('bGen').disabled=true;$('bGen').classList.add('busy');
 const old=S;stopTimers();S=null;if(old&&old.mode==='nz'&&!recentOn())api('/api/inbox/'+encodeURIComponent(old.address),{method:'DELETE'}).catch(()=>{});
 $('addr').textContent=t('creating');$('exp').textContent='';$('expiryWrap').style.display='none';status(t('conn'));
 const J={'Content-Type':'application/json'},errs=[];let ns=null;
 const tries=[
  ['NenzMail',async()=>{const d=await api('/api/inbox/create',{method:'POST'});const em=d&&(d.email||d.address||(d.inbox&&d.inbox.email));if(!em)throw new Error('bad response');const raw=d.expiresAt;let ex=NaN;
   if(typeof raw==='number'||(typeof raw==='string'&&/^\\d+(?:\\.\\d+)?$/.test(raw.trim()))){const n=Number(raw);ex=n>1e12?n:n>1e9?n*1000:NaN}
   else if(raw)ex=Date.parse(raw);
   if(!Number.isFinite(ex))ex=Date.now()+(Number(d.ttl)>0?Number(d.ttl):3600)*1000;return{address:em,expires:ex,mode:'nz'}}],
  ['mail.tm',async()=>{const dm=await http(TM,'/domains');const dom=(dm['hydra:member']||dm).find(x=>x.isActive).domain;const address=rnd(10)+'@'+dom,password=rnd(16);await http(TM,'/accounts',{method:'POST',headers:J,body:JSON.stringify({address,password})});const k=await http(TM,'/token',{method:'POST',headers:J,body:JSON.stringify({address,password})});return{address,token:k.token,expires:Date.now()+3600e3,mode:'tm'}}],
  ['GuerrillaMail',async()=>{const d=await gm({f:'get_email_address',lang:'en'});if(!d.email_addr)throw new Error('bad response');return{address:d.email_addr,token:d.sid_token,expires:Date.now()+3600e3,mode:'gm'}}]];
 for(const [n,f] of tries){try{ns=await f();break}catch(e){errs.push(n+': '+(e.message||e))}}
 if(ns){S=ns;start();status(ns.mode==='nz'?'':t('fb'));toast(t('gen_ok'))}
 else{store.set('tm_session',null);$('addr').textContent=t('failT');status(t(navigator.onLine?'fail':'e_off'),true)}
 busy=false;$('bGen').disabled=false;$('bGen').classList.remove('busy');if(ns){$('bGen').classList.add('done');setTimeout(()=>$('bGen').classList.remove('done'),700)}}
let pollBusy=false,fails=0,polled=false;
async function poll(){if(!S||pollBusy||(document.hidden&&polled&&!bgPoll()))return false;pollBusy=true;try{return await pollInner()}finally{pollBusy=false;polled=true}}
function pollOk(){if(fails>=3){clearInterval(timer);timer=setInterval(poll,8000)}fails=0;const x=$('stat');if(x.dataset.pe)status('')}
function pollErr(e){fails++;status(t(!navigator.onLine?'e_off':e&&e.status===429?'e_rate':e&&e.status>=500?'e_prov':'e_net'),true);$('stat').dataset.pe='1';if(fails===3){clearInterval(timer);timer=setInterval(poll,30000)}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S)poll()});
async function pollInner(){if(!S)return false;const a=S.address;try{let arr;
  if(S.mode==='nz'){let d;try{d=await api('/api/inbox/'+encodeURIComponent(a)+'/emails')}catch(e){if(e.status===404)d=[];else throw e}
   arr=(Array.isArray(d)?d:(d.emails||d.messages||[])).map(m=>({id:String(m.id),from:m.from,date:m.date,subject:m.subject}))}
  else if(S.mode==='tm'){const d=await tm('/messages?page=1');arr=(d['hydra:member']||[]).map(m=>({id:m.id,from:(m.from&&m.from.name?m.from.name+' <'+m.from.address+'>':(m.from&&m.from.address)||''),date:m.createdAt,subject:m.subject}))}
  else{const d=await gm({f:'check_email',seq:0});arr=(d.list||[]).map(m=>({id:String(m.mail_id),from:m.mail_from,date:Number(m.mail_timestamp)*1000,subject:m.mail_subject}))}
  if(!S||S.address!==a)return false;
  const list=arr.map(m=>{const p=parseFrom(m.from);let ts=typeof m.date==='number'?m.date:Date.parse(m.date);if(!isFinite(ts))ts=tsMap[m.id]||(tsMap[m.id]=Date.now());return{id:m.id,from:p.addr,name:p.name,subject:m.subject,ts,intro:''}}).sort((x,y)=>y.ts-x.ts);
  let fresh=false;list.forEach(m=>{if(!seen.has(m.id)){seen.add(m.id);if(!first){fresh=true;notify(m)}}});first=false;msgs=list;render();queueAnalysis();pollOk();return fresh}catch(e){if(S&&S.address===a)pollErr(e);return false}}
/*SMARTOTP-START*/
const SMART_V='otp-parser-v1';
const SM_CFG={maxText:60000,maxCand:200,maxUrls:200,maxLinks:5,maxDepth:200};
/* Keyword lists are data, so new languages can be added without touching the logic */
const OTP_KW={
 strong:{en:['\\botp\\b','one[- ]?time (?:password|passcode|code|pin)','verification (?:code|pin|number|token)','verify code','security (?:code|pin|token)','log[- ]?in (?:code|pin|verification)','sign[- ]?in (?:code|pin)','authentication (?:code|pin)','authorization code','confirmation (?:code|pin)','access code','pass ?code','temporary (?:code|password)','\\bpin\\b'],
  bn:['ওটিপি','ভেরিফিকেশন কোড','যাচাইকরণ কোড','নিরাপত্তা কোড','লগইন কোড','ভেরিফিকেশন পিন','নিরাপত্তা পিন','কনফার্মেশন কোড','অ্যাক্সেস কোড']},
 weak:{en:['\\bcode\\b','verify','verification','confirm','\\btoken\\b'],bn:['কোড','ভেরিফাই','যাচাই','পিন']}};
const mkRe=g=>new RegExp('(?:'+[].concat(...Object.values(g)).join('|')+')','i');
const STRONG_RE=mkRe(OTP_KW.strong),WEAK_RE=mkRe(OTP_KW.weak);
const ADJ_RE=/(?:otp|code|pin|passcode|token|password|কোড|ওটিপি|পিন)\s*(?:is|are|:|=|-|–|—|হলো|হল)?\s*[:=\-–—]?\s*[\[\(\{"'“‘<*]*\s*$/i;
const ADJ_AFTER_RE=/^\s*(?:is|হলো|হল)?\s*(?:your|the|এই|আপনার)?\s*(?:[a-z]+\s){0,2}(?:code|otp|pin)/i;
const ORDER_RE=/(order|invoice|transaction|txn|payment|reference|\bref\b|tracking|shipment|receipt|booking|ticket|account (?:no|number)|consignment|parcel|ইনভয়েস|অর্ডার|লেনদেন)/i;
const PHONE_RE=/(phone|mobile|\btel\b|call|whatsapp|contact|hotline|helpline|ফোন|মোবাইল|কল|হটলাইন)/i;
const MONEY_AFTER_RE=/^\s*(?:bdt|tk\b|taka|usd|dollars?|inr|eur|টাকা|৳|\$|%)/i;
const MONEY_BEFORE_RE=/(price|amount|total|balance|cost|পরিমাণ|মোট)/i;
const OLD_RE=/(previous|old|last|expired|earlier|former|আগের|পুরনো|পুরোনো)/i;
const BN_DIGITS={'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
const SVC={'google.com':'Google','gmail.com':'Google','facebook.com':'Facebook','facebookmail.com':'Facebook','meta.com':'Meta','instagram.com':'Instagram','microsoft.com':'Microsoft','live.com':'Microsoft','outlook.com':'Microsoft','apple.com':'Apple','discord.com':'Discord','github.com':'GitHub','twitter.com':'X (Twitter)','x.com':'X (Twitter)','amazon.com':'Amazon','paypal.com':'PayPal','linkedin.com':'LinkedIn','telegram.org':'Telegram','whatsapp.com':'WhatsApp','tiktok.com':'TikTok','netflix.com':'Netflix','spotify.com':'Spotify','steampowered.com':'Steam','openai.com':'OpenAI','uber.com':'Uber','snapchat.com':'Snapchat','reddit.com':'Reddit','binance.com':'Binance','youtube.com':'YouTube','zoom.us':'Zoom','dropbox.com':'Dropbox','adobe.com':'Adobe','canva.com':'Canva','figma.com':'Figma','vercel.com':'Vercel','notion.so':'Notion','replit.com':'Replit','shopify.com':'Shopify'};

function decodeEntities(s){return String(s).replace(/&(#x[0-9a-f]+|#\d+|nbsp|amp|lt|gt|quot|apos);/gi,(m,e)=>{e=e.toLowerCase();if(e[0]==='#'){const n=e[1]==='x'?parseInt(e.slice(2),16):parseInt(e.slice(1),10);return n>0&&n<0x110000?String.fromCodePoint(n):m}return({nbsp:' ',amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"})[e]})}
/* Derived copy only: the stored original message is never touched */
function normText(s,decode){s=String(s==null?'':s).slice(0,SM_CFG.maxText*2);if(decode)s=decodeEntities(s);
 s=s.replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g,'').replace(/[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,' ').replace(/\r/g,'').replace(/[০-৯]/g,d=>BN_DIGITS[d]);
 return s.replace(/[ \t\f\v]+/g,' ').replace(/ *\n */g,'\n').replace(/\n{3,}/g,'\n\n').trim().slice(0,SM_CFG.maxText)}

/* Guard: pathological HTML (huge/deeply nested) skips the DOM and uses a linear regex fallback */
function htmlTooComplex(html){let depth=0,max=0,n=0,m;const re=/<(\/?)([a-z][a-z0-9]*)/gi;while((m=re.exec(html))){if(++n>8000)return true;if(/^(br|img|meta|link|hr|input|area|base|col|wbr)$/i.test(m[2]))continue;if(m[1])depth=Math.max(0,depth-1);else{depth++;if(depth>max)max=depth;if(max>400)return true}}return false}
function htmlFallback(html){const o={text:'',anchors:[],fallback:true};const h=String(html).slice(0,300000);let m,re=/href\s*=\s*["']([^"']{1,2000})["']/gi;
 while((m=re.exec(h))&&o.anchors.length<300)o.anchors.push({href:m[1].trim(),text:''});
 o.text=h.replace(/<(script|style)[\s\S]*?<\/\1\s*>/gi,' ').replace(/<br\s*\/?>|<\/(?:p|div|tr|td|th|li|h[1-6])\s*>/gi,'\n').replace(/<[^>]*>/g,' ');return o}
/* HTML -> text + anchors. DOMParser never runs scripts or loads resources. */
function htmlToText(html){const out={text:'',anchors:[]};if(!html)return out;if(htmlTooComplex(html))return htmlFallback(html);let doc;
 try{doc=new DOMParser().parseFromString(String(html).slice(0,300000),'text/html')}catch(e){return out}
 doc.querySelectorAll('script,style,noscript,template,head,title,meta,link,svg').forEach(n=>n.remove());
 const hid=/display\s*:\s*none|visibility\s*:\s*hidden|font-size\s*:\s*0(?:px|pt|em)?\s*(?:;|$|!)|opacity\s*:\s*0(?:\.0+)?\s*(?:;|$|!)|max-height\s*:\s*0|mso-hide\s*:\s*all/i;
 doc.querySelectorAll('[hidden],[style]').forEach(n=>{if(n.hasAttribute('hidden')||hid.test(n.getAttribute('style')||''))n.remove()});
 const parts=[];let budget=SM_CFG.maxText*2;
 (function walk(n,d){if(d>SM_CFG.maxDepth)return;for(const c of n.childNodes){if(budget<=0)return;
  if(c.nodeType===3){const v=c.nodeValue;parts.push(v);budget-=v.length}
  else if(c.nodeType===1){const tag=c.tagName;if(tag==='BR'){parts.push('\n');continue}
   const blk=/^(P|DIV|TR|TD|TH|LI|H[1-6]|TABLE|UL|OL|BLOCKQUOTE|SECTION|ARTICLE|HEADER|FOOTER|CENTER)$/.test(tag);parts.push(blk?'\n':' ');
   if(tag==='A'){const h=c.getAttribute('href');if(h&&out.anchors.length<300)out.anchors.push({href:h.trim(),text:(c.textContent||'').replace(/\s+/g,' ').trim().slice(0,200)})}
   walk(c,d+1);parts.push(blk?'\n':' ')}}})(doc.body||doc,0);
 out.text=parts.join('');return out}

function levelOf(s){return s>=80?'strong':s>=60?'likely':s>=40?'possible':'ignore'}
function kindOf(ctx){const x=ctx.toLowerCase();return /otp|ওটিপি/.test(x)?'otp':/pass ?code/.test(x)?'passcode':/\bpin\b|পিন/.test(x)?'pin':/security|নিরাপত্তা/.test(x)?'security_code':/log[- ]?in|sign[- ]?in|লগইন/.test(x)?'login_code':/authentic/.test(x)?'authentication_code':/verif|confirm|ভেরিফ|যাচাই|কনফার্ম/.test(x)?'verification_code':'unknown'}

function scoreOtp(T,i,len,code,type,isSubject,flags){
 const e=i+len;const ls=T.lastIndexOf('\n',i-1)+1;let le=T.indexOf('\n',e);if(le<0)le=T.length;
 const alone=T.slice(ls,le).replace(/[\s\[\]\(\)\*"'<>]/g,'')===code.replace(/\s/g,'')||T.slice(ls,le).trim()===flags.raw;
 let before=alone?T.slice(Math.max(0,i-160),i).split('\n').filter(x=>x.trim()).slice(-2).join(' ')+' ':T.slice(Math.max(0,i-80),i).split(/\n|[.!?।](?=\s)/).pop();const after=T.slice(e,e+60);
 const strongB=STRONG_RE.test(before),strongA=STRONG_RE.test(after.slice(0,45)),weakB=WEAK_RE.test(before),weakA=WEAK_RE.test(after.slice(0,45));
 const adj=ADJ_RE.test(before)||ADJ_AFTER_RE.test(after);const strong=strongB||strongA,weak=weakB||weakA;
 let s=0;if(strong)s+=40;else if(weak)s+=20;else s-=30;
 if(adj&&(strong||weak))s+=20;
 if(type==='numeric'){s+=len===6?20:(len===4||len===8)?15:10}else s+=(adj&&(strong||weak))?25:15;
 if(isSubject&&(strong||weak))s+=15;
 const win=T.slice(Math.max(0,i-120),e+160);
 if(/expir|valid|within|মেয়াদ|বৈধ/i.test(win))s+=10;
 if(/verif|confirm|ভেরিফাই|যাচাই/i.test(win))s+=10;
 if(alone)s+=10;
 const protectedCtx=strong&&adj;
 if(ORDER_RE.test(before.slice(-40)))s-=protectedCtx?10:30;
 if(flags.hash)s-=protectedCtx?0:30;
 if(PHONE_RE.test(before.slice(-30)))s-=50;
 if(MONEY_AFTER_RE.test(after.slice(0,12))||MONEY_BEFORE_RE.test(before.slice(-25)))s-=50;
 if(type==='numeric'&&len===4&&/^(19|20)\d\d$/.test(code)&&!adj)s-=40;
 if(type==='numeric'&&/^(19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])$/.test(code))s-=40;
 if(OLD_RE.test(before.slice(-35)))s-=35;
 if(!strong&&i>T.length*0.85)s-=20;
 if(/©|copyright/i.test(before.slice(-20)))s-=40;
 return{score:Math.max(0,Math.min(100,s)),keyword:(before+' '+after.slice(0,45))}}

function scanOtp(T,isSubject,out){let n=0,m;
 const add=(code,i,len,type,flags,gate)=>{if(++n>SM_CFG.maxCand)return;const r=scoreOtp(T,i,len,code,type,isSubject,flags);
  if(gate&&!(STRONG_RE.test(r.keyword)||WEAK_RE.test(r.keyword)))return;
  out.push({code,display:flags.raw,type,score:r.score,pos:i,kind:kindOf(r.keyword),subject:isSubject})};
 const re1=/\d+/g;while((m=re1.exec(T))&&n<SM_CFG.maxCand*3){const s=m[0],i=m.index,len=s.length;if(len<4||len>8)continue;
  const prev=T[i-1]||' ',next=T[i+len]||' ',nn=T[i+len+1]||'';
  if(/[A-Za-z]/.test(prev)||/[A-Za-z]/.test(next))continue;
  if(/[.:\/@$৳£€¥+_]/.test(prev))continue;
  if((prev==='-'||prev===','||prev==='.')&&/\d/.test(T[i-2]||''))continue;
  if(/[.:\/,%-]/.test(next)&&/\d/.test(nn))continue;if(next==='%')continue;
  add(s,i,len,'numeric',{raw:s,hash:prev==='#'},false)}
 const re2=/\d(?: \d){3,7}(?!\d)/g;while((m=re2.exec(T))){const i=m.index,prev=T[i-1]||' ';if(/[\dA-Za-z+]/.test(prev))continue;const j=m[0].replace(/ /g,'');if(j.length<4||j.length>8)continue;add(j,i,m[0].length,'numeric',{raw:m[0]},true)}
 const re3=/\d{2,4}(?:[- ]\d{2,4}){1,3}/g;while((m=re3.exec(T))){const i=m.index,prev=T[i-1]||' ',next=T[i+m[0].length]||' ';if(/[\d+\-A-Za-z]/.test(prev)||/[\d\-A-Za-z]/.test(next))continue;
  if(/^(19|20)\d{2}[- ]\d{2}[- ]\d{2}$/.test(m[0]))continue;const j=m[0].replace(/[- ]/g,'');if(j.length<4||j.length>8||/^\d{4}$/.test(m[0])||/ \d | \d$/.test(m[0]))continue;
  if(/^\d+$/.test(m[0])||j.length===m[0].replace(/ /g,'').length&&!/[- ]/.test(m[0]))continue;add(j,i,m[0].length,'numeric',{raw:m[0]},true)}
 const re4=/[A-Z0-9]{5,8}/g;while((m=re4.exec(T))){const s=m[0],i=m.index,prev=T[i-1]||' ',next=T[i+s.length]||' ';if(/[A-Za-z0-9]/.test(prev)||/[A-Za-z0-9]/.test(next))continue;
  if(!/\d/.test(s)||!/[A-Z]/.test(s))continue;add(s,i,s.length,'alphanumeric',{raw:s},true)}}

function detectOtp(subject,body){const c=[];try{scanOtp(subject,true,c);scanOtp(body,false,c)}catch(e){return{primary:null,others:[]}}
 const by=new Map();for(const x of c){const k=x.code.toUpperCase();const o=by.get(k);if(!o)by.set(k,Object.assign({},x));else{if(x.score>o.score)Object.assign(o,x,{score:x.score});if(o.score>0&&(o.subject||x.subject))o.score=Math.min(100,o.score+5)}}
 const list=[...by.values()].filter(x=>x.score>=40).sort((a,b)=>b.score-a.score||a.pos-b.pos);
 const prim=list.find(x=>x.score>=60)||null;const fin=x=>({code:x.code,display:x.display,type:x.type,kind:x.kind,confidence:x.score,level:levelOf(x.score)});
 return{primary:prim?fin(prim):null,others:list.filter(x=>x!==prim).slice(0,5).map(fin)}}

function detectExpiry(T,receivedAt){const U={s:1,m:60,h:3600};const unit=u=>/^(sec|সেক)/i.test(u)?U.s:/^(min|মিন)/i.test(u)?U.m:U.h;
 let m,re=/(?:in|for|within|after)\s+(\d{1,3})\s*(seconds?|secs?|minutes?|mins?|hours?|hrs?)\b/gi,k=0;
 while((m=re.exec(T))&&k++<20){if(/expir|valid|use|active|good/i.test(T.slice(Math.max(0,m.index-60),m.index))){const s=Number(m[1])*unit(m[2]);if(s>=10&&s<=86400)return{expiresAt:receivedAt+s*1000,text:m[0]}}}
 re=/(\d{1,3})\s*(মিনিট|সেকেন্ড|ঘণ্টা|ঘন্টা)/g;k=0;
 while((m=re.exec(T))&&k++<20){if(/মেয়াদ|বৈধ|কার্যকর|ব্যবহার/.test(T.slice(Math.max(0,m.index-40),m.index+m[0].length+30))){const s=Number(m[1])*unit(m[2]);if(s>=10&&s<=86400)return{expiresAt:receivedAt+s*1000,text:m[0]}}}
 const a=/(?:valid until|expires? at|until|before)\s+(\d{1,2}[:.]\d{2}\s?(?:AM|PM)?)/i.exec(T);return a?{expiresAt:null,text:a[0]}:{expiresAt:null,text:''}}

/* ---------- links ---------- */
const reg2=h=>h.split('.').slice(-2).join('.');
function linkWarnings(u,anchorText){const w=[],h=u.hostname;
 if(/^\d{1,3}(?:\.\d{1,3}){3}$/.test(h)||h.includes(':'))w.push('ip');
 if(/(^|\.)xn--/.test(h))w.push('puny');
 if(h.split('.').length>5)w.push('sub');
 if(u.protocol==='http:')w.push('http');
 if(u.username||u.password)w.push('user');
 const am=/(?:https?:\/\/)?((?:[a-z0-9-]+\.)+[a-z]{2,})/i.exec(anchorText||'');
 if(am){const a=am[1].toLowerCase();if(!(h===a||h.endsWith('.'+a)||a.endsWith('.'+h)||reg2(a)===reg2(h)))w.push('mismatch')}
 return w}
function evalLink(url,anchor,ctx){let u;try{u=new URL(url)}catch(e){return null}if(u.protocol!=='https:'&&u.protocol!=='http:')return null;
 const a=(anchor||'').toLowerCase();let dec=u.pathname+u.search;try{dec=decodeURIComponent(dec)}catch(e){}dec=dec.toLowerCase();const h=u.hostname.toLowerCase();let s=0,type='other';
 const unsub=/unsubscribe|opt-?out|email-preferences|manage[-_ ]preferences|preferences/.test(a+' '+dec);
 const reset=/reset|forgot|recover/.test(a+' '+dec),ver=/verif|confirm|activat|validat/.test(dec),verA=/verify|confirm|activate|validate|ভেরিফাই|কনফার্ম|যাচাই|সক্রিয়/.test(a),login=/magic|login|signin|sign-in|\/auth/.test(a+' '+dec);
 if(verA)s+=30;if(/verif/.test(dec))s+=30;if(/confirm/.test(dec))s+=25;if(/activat/.test(dec))s+=25;if(/validat/.test(dec))s+=20;if(login)s+=20;if(reset)s+=25;
 if(/verify your|confirm your|activate your|to (?:verify|confirm)/i.test(ctx||''))s+=20;
 if(/^(click|track|links?|email|em|mail|mandrillapp|sendgrid|list-manage|mailchi)\b/.test(h)||/\/(click|track|redirect)\b/.test(dec))s-=10;
 if(unsub){type='unsubscribe';s=Math.min(s,0)-50}else if(reset)type='password_reset';else if(ver||verA)type='verification';else if(login)type='login';else if(/privacy|terms|help|support|contact|about|policy|faq/.test(a+' '+h))type='info';
 let p=u.pathname+u.search;if(p==='/')p='';return{url:u.href===url||url.indexOf(u.href)===0?url:url,type,confidence:Math.max(0,Math.min(100,s)),anchor:anchor||'',host:h,path:p.length>32?p.slice(0,32)+'…':p,warnings:linkWarnings(u,anchor)}}
function detectLinks(anchors,text){const seen=new Map(),cand=[];
 for(const a of anchors){if(cand.length>=SM_CFG.maxUrls)break;if(seen.has(a.href))continue;seen.set(a.href,1);cand.push({url:a.href,anchor:a.text,ctx:''})}
 const re=/https?:\/\/[^\s<>"'\u200b]+/gi;let m,k=0;
 while((m=re.exec(text))&&k++<SM_CFG.maxUrls){const u=m[0].replace(/[.,;:!?)\]}>]+$/,'');if(seen.has(u))continue;seen.set(u,1);cand.push({url:u,anchor:'',ctx:text.slice(Math.max(0,m.index-60),m.index)})}
 const all=[];for(const c of cand){if(all.length>=SM_CFG.maxUrls)break;const r=evalLink(c.url,c.anchor,c.ctx);if(r)all.push(r)}
 all.sort((a,b)=>b.confidence-a.confidence);
 const isAct=x=>x.type==='verification'||x.type==='password_reset'||x.type==='login';
 const primary=all.find(x=>isAct(x)&&x.confidence>=25)||null;
 return{primary,others:all.filter(x=>x!==primary).slice(0,SM_CFG.maxLinks)}}

function detectService(addr,name,subject){const d=String(addr||'').split('@')[1]||'';const dl=d.toLowerCase();
 for(const k in SVC){if(dl===k||dl.endsWith('.'+k))return{name:SVC[k],domain:dl}}
 const sj=String(subject||'').toLowerCase();for(const k in SVC){if(sj.includes(SVC[k].toLowerCase().split(' ')[0])&&SVC[k].length>3)return{name:SVC[k],domain:dl}}
 return{name:name||dl,domain:dl}}

/* Public entry: never throws, always returns a result object */
function smartAnalyze(msg){try{
 const html=msg.html||'',h=html?htmlToText(html):{text:'',anchors:[]};
 const body=normText(html&&h.text.trim()?h.text:(msg.text||''),!(html&&h.text.trim())||!!h.fallback);const subj=normText(msg.subject||'',true);
 const plain=normText(msg.text||'',true);
 const otp=detectOtp(subj,body),exp=otp.primary?detectExpiry(body+'\n'+subj+'\n'+plain,msg.receivedAt||Date.now()):{expiresAt:null,text:''};
 const links=detectLinks(h.anchors,plain+'\n'+body);
 const svc=detectService(msg.from,msg.fromName,msg.subject);
 return{v:SMART_V,failed:false,otp:otp.primary?Object.assign({},otp.primary,{expiresAt:exp.expiresAt,expiryText:exp.text}):null,others:otp.others,primaryLink:links.primary,links:links.others,service:svc,analyzedAt:Date.now()}
 }catch(e){return{v:SMART_V,failed:true,otp:null,others:[],primaryLink:null,links:[],service:{name:'',domain:''}}}}
/*SMARTOTP-END*/

const hue=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%360;return h};
const ago=x=>{const m=Math.floor((Date.now()-x)/60000);return m<1?t('ago_now'):m<60?m+t('ago_m'):m<1440?Math.floor(m/60)+t('ago_h'):new Date(x).toLocaleDateString(lang==='bn'?'bn-BD':'en-GB')};
let INBOX_FILTER='all';
const bodyIndex=new Map();let searchRun=0;
const readKey=()=>`tm_read_${(S&&S.address||'no-session').replace(/[^a-z0-9@._-]/gi,'_')}`;
function readSet(){const v=store.get(readKey(),[]);return new Set(Array.isArray(v)?v:[])}
function markRead(id){const r=readSet();r.add(String(id));store.set(readKey(),[...r].slice(-500))}
function render(){ $('cnt').textContent=msgs.length;
 const q=(($('inboxSearch')&&$('inboxSearch').value)||'').trim().toLowerCase(),read=readSet();
 const visible=msgs.filter(m=>{const a=AN[m.id],hay=[m.name,m.from,m.subject,m.intro,bodyIndex.get(String(m.id))||''].join(' ').toLowerCase(),isRead=read.has(String(m.id));return(!q||hay.includes(q))&&(INBOX_FILTER==='unread'?!isRead:INBOX_FILTER==='read'?isRead:INBOX_FILTER!=='code'||!!(a&&a.otp))});
 $('empty').style.display=visible.length?'none':'block';
 $('empty').classList.toggle('filtered',!!(msgs.length&&!visible.length));
 if(msgs.length&&!visible.length){$('empty').querySelector('b').textContent=t('no_match');$('empty').querySelector('span').textContent='';}
 else{$('empty').querySelector('b').textContent=t('e_t');$('empty').querySelector('span').textContent=t('e_b');}
 $('list').innerHTML=visible.map(m=>{const n=m.name||m.from.split('@')[0]||'?';return`<li data-id="${esc(m.id)}" class="${m.id===openId?'on':''} ${read.has(String(m.id))?'':'is-unread'}" tabindex="0" aria-label="${read.has(String(m.id))?'':esc(t('x_unread'))+': '}${esc(t('msg_from').replace('{s}',m.subject||t('nosub')).replace('{f}',m.from||''))}"><div class="av" style="background:hsl(${hue(m.from.split('@')[1]||n)} 55% 42%)">${esc(n[0].toUpperCase())}</div><div class="mi"><b>${esc(m.subject||t('nosub'))}</b><span>${esc(n)} · ${esc(m.intro||m.from)}</span>${badges(m.id)}</div><span style="flex:none;color:var(--mut);font-size:.76rem">${ago(m.ts)}</span></li>`}).join('');renderHist()}
$('list').addEventListener('click',e=>{const li=e.target.closest('li');if(li)openMsg(li.dataset.id)});
$('list').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const li=e.target.closest('li');if(li){e.preventDefault();openMsg(li.dataset.id)}}});
let _sd;$('inboxSearch').addEventListener('input',()=>{clearTimeout(_sd);_sd=setTimeout(()=>render(),150)});
$('inboxFilter').addEventListener('change',e=>{INBOX_FILTER=e.target.value;render()});
let MASK=store.get('tm_mask',false),HF='all';
const fmtMs=ms=>{const m=Math.floor(ms/60000),s=Math.floor(ms%60000/1000);return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')};
const otpShow=c=>MASK?'••••••':esc(c);
const cpOtp=c=>copy(c,MASK?t('codecopied'):t('codecopied')+': '+c);
const stOf=o=>o.expiresAt?(o.expiresAt>Date.now()?'act':'exp'):'unk';
const stLabel=s=>s==='act'?t('s_act'):s==='exp'?t('s_expf'):t('s_unk');
function badges(id){const a=AN[id];if(!a||a.failed)return'';const b=[];if(a.otp)b.push(`<span class="bd"><svg class="i" data-ic="key" viewBox="0 0 24 24" aria-hidden="true">${IC.key}</svg>${otpShow(a.otp.code)}</span>`);if(a.primaryLink)b.push(`<span class="bd"><svg class="i" data-ic="link" viewBox="0 0 24 24" aria-hidden="true">${IC.link}</svg>${t('s_verify')}</span>`);return b.length?`<div class="bds">${b.join('')}</div>`:''}
function tickOtp(){document.querySelectorAll('[data-oexp]').forEach(el=>{const ex=Number(el.dataset.oexp);if(!ex){el.textContent=el.dataset.txt||'';return}const left=ex-Date.now();el.textContent=left<=0?t('s_expd'):t('exp')+' '+fmtMs(left)});
 document.querySelectorAll('[data-hexp]').forEach(el=>{const ex=Number(el.dataset.hexp),st=ex?(ex>Date.now()?'act':'exp'):'unk';el.className='hs '+st;el.textContent=stLabel(st)})}
async function fetchFull(id,signal){const so=signal?{signal}:{};if(S.mode==='nz'){const d=await api('/api/email/'+encodeURIComponent(id),so);return{html:d.html||'',text:d.text||''}}
 if(S.mode==='tm'){const d=await tm('/messages/'+id,so);return{html:(d.html||[]).join(''),text:d.text||''}}
 const d=await gm({f:'fetch_email',email_id:id});return{html:d.mail_body||'',text:''}}
async function analyzeId(id,full){if(AN[id])return AN[id];const a0=S&&S.address,m=msgs.find(x=>x.id===id)||{};let f;
 try{f=full||await fetchFull(id)}catch(e){return{failed:true,otp:null,others:[],primaryLink:null,links:[],service:{name:'',domain:''}}}
 const r=Object.assign(smartAnalyze({subject:m.subject,from:m.from,fromName:m.name,text:f.text,html:f.html,receivedAt:m.ts}),{id,ts:m.ts,subject:m.subject,from:m.from});
 if(S&&S.address===a0){AN[id]=r;if(FRESH.has(id)&&r.otp)tmEmit('tm:code-ready',{id,a:r})}return r}
async function queueAnalysis(){if(qrun)return;qrun=true;try{let n=0;for(const m of msgs.slice()){if(AN[m.id]||n>=8)continue;n++;await analyzeId(m.id);render()}}catch(e){}finally{qrun=false}}
function warnHtml(p){return p.warnings.length?`<div class="warn"><svg class="i" data-ic="flag" viewBox="0 0 24 24" aria-hidden="true">${IC.flag}</svg><span>${t('s_warn')} ${p.warnings.map(w=>t('w_'+w)).join(' · ')}</span></div>`:''}
function openBtn(p,i,main){return p.warnings.length?`<button class="btn p" data-act="openw" data-i="${i}">${t('s_openw')}</button>`:`<a class="btn p" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${main?t('s_open'):t('d_open')}</a>`}
function renderSmart(){const d=$('det'),a=SM;
 if(!openId){d.className='det';d.innerHTML='';return}
 if(SMP){d.className='det on';d.innerHTML=`<small style="color:var(--mut)">${t('s_ing')}</small>`;return}
 if(!a){d.className='det';d.innerHTML='';return}
 if(a.failed){d.className='det on';d.innerHTML=`<small style="color:var(--mut)">${t('s_fail')}</small>`;return}
 let h='';const L=[];if(a.primaryLink)L.push(a.primaryLink);a.links.forEach(x=>L.push(x));a.L=L;
 if(a.otp){const o=a.otp;
  h+=`<div class="sm"><div class="smh"><span class="ico-l"><svg class="i" data-ic="key" viewBox="0 0 24 24" aria-hidden="true">${IC.key}</svg>${t('s_otp')}</span><span class="svc">${esc((a.service&&a.service.name)||'')}</span></div><button class="code" data-act="reveal" aria-label="${t('s_copy')}">${otpShow(o.code)}</button><div class="smr"><button class="btn p" data-act="copyotp"><svg class="i" viewBox="0 0 24 24">${IC.copy}</svg>${t('s_copy')}</button><span class="oexp" data-oexp="${o.expiresAt||''}" data-txt="${esc(o.expiryText||'')}"></span></div>`;
  if(a.others.length)h+=`<details><summary>${t('s_more').replace('{n}',a.others.length)}</summary><div class="smr" style="margin-top:8px">${a.others.map(c=>`<button class="otp" data-c="${esc(c.code)}">${esc(c.display)}</button>`).join('')}</div></details>`;
  h+='</div>'}
 if(a.primaryLink){const p=a.primaryLink,lt=p.type==='password_reset'?'s_reset':p.type==='login'?'s_login':'s_link';
  h+=`<div class="sm"><div class="smh"><span class="ico-l"><svg class="i" data-ic="link" viewBox="0 0 24 24" aria-hidden="true">${IC.link}</svg>${t(lt)}</span></div><div class="u"><b>${esc(p.host)}</b><span style="color:var(--mut)">${esc(p.path)}</span></div>${warnHtml(p)}<div class="smr">${openBtn(p,0,true)}<button class="btn s" data-act="copyl" data-i="0">${t('d_copy')}</button></div></div>`}
 const off=a.primaryLink?1:0;
 if(a.links.length)h+=`<div class="sm"><details style="margin:0"><summary>${t('s_other')} (${a.links.length})</summary>${a.links.map((p,i)=>`<div class="ol"><span class="u"><b>${esc(p.host)}</b><span style="color:var(--mut)">${esc(p.path)}</span>${p.warnings.length?' <svg class="i warn-ic" data-ic="flag" viewBox="0 0 24 24" aria-hidden="true">'+IC.flag+'</svg>':''}</span>${openBtn(p,i+off,false)}<button class="btn s" data-act="copyl" data-i="${i+off}">${t('d_copy')}</button></div>`).join('')}</details></div>`;
 if(!a.otp)h=`<small style="color:var(--mut);display:block;margin-bottom:8px">${t('s_none')}</small>`+h;
 d.className='det on';d.innerHTML=h;tickOtp()}
$('det').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!SM)return;const act=b.dataset.act;
 if(act==='copyotp'&&SM.otp)cpOtp(SM.otp.code);
 else if(act==='reveal'&&MASK&&SM.otp)b.textContent=b.textContent==='••••••'?SM.otp.code:'••••••';
 else if(act==='reveal'&&SM.otp)cpOtp(SM.otp.code);
 else if(b.dataset.c)cpOtp(b.dataset.c);
 else if(act==='copyl'&&SM.L[b.dataset.i])copy(SM.L[b.dataset.i].url,t('linkcopied'));
 else if(act==='openw'){const p=SM.L[b.dataset.i];if(p&&confirm(t('s_conf')+'\n\n'+p.host+'\n'+p.warnings.map(w=>t('w_'+w)).join('\n')))window.open(p.url,'_blank','noopener,noreferrer')}});
function renderHist(){const sec=$('hsec'),items=Object.values(AN).filter(a=>a&&a.otp).sort((a,b)=>b.ts-a.ts);
 if(!items.length){sec.style.display='none';return}sec.style.display='';
 const shown=items.filter(a=>HF==='all'||stOf(a.otp)===HF);
 $('hf').innerHTML=[['all','s_all'],['act','s_act'],['exp','s_expf']].map(f=>`<button class="${HF===f[0]?'on':''}" data-f="${f[0]}">${t(f[1])}</button>`).join('')+`<button data-mask="1">${MASK?t('s_show'):t('s_hide')}</button>`;
 $('hl2').innerHTML=shown.map(a=>{const st=stOf(a.otp);return`<div class="hi" data-id="${esc(a.id)}" tabindex="0"><div class="hc"><b>${otpShow(a.otp.code)}</b><span>${esc((a.service&&a.service.name)||a.from||'')} · ${ago(a.ts)}</span></div><span class="hs ${st}" data-hexp="${a.otp.expiresAt||''}">${stLabel(st)}</span><button class="btn s" data-cc="${esc(a.otp.code)}" aria-label="${t('s_copy')}">${t('copy')}</button></div>`}).join('')||`<p style="color:var(--mut)">${t('s_nohist')}</p>`;tickOtp()}
$('hsec').addEventListener('click',e=>{const b=e.target.closest('button');
 if(b&&b.dataset.f){HF=b.dataset.f;renderHist();return}
 if(b&&b.dataset.mask){MASK=!MASK;store.set('tm_mask',MASK);render();renderHist();renderSmart();return}
 if(b&&b.dataset.cc){cpOtp(b.dataset.cc);return}
 const row=e.target.closest('.hi');if(row)openMsg(row.dataset.id)});
/* SECURITY: email HTML is untrusted. Layers:
 1) iframe sandbox WITHOUT allow-scripts, so no script can run. allow-same-origin is kept only so the parent can read the frame height; it is harmless without scripts.
    NEVER add allow-scripts, allow-forms, allow-popups or allow-top-navigation here.
 2) A CSP <meta> placed first in the document: no scripts, frames, objects, forms or network calls; images only from data: unless the user opts in for this one message.
 3) DOMParser strips embedding/navigation elements, on* handlers and script-like URLs before the HTML reaches the frame. */
const MAIL_CSP=img=>"default-src 'none'; style-src 'unsafe-inline'; img-src data:"+(img?' https:':'')+"; form-action 'none'";
function cleanMail(html){let d;cleanMail.blocked=0;try{d=new DOMParser().parseFromString(String(html).slice(0,500000),'text/html')}catch(e){return''}
 const st=Array.from(d.head?d.head.querySelectorAll('style'):[]).map(n=>n.outerHTML).join('');
 d.querySelectorAll('script,iframe,frame,frameset,object,embed,applet,form,base,link,meta,noscript,audio,video,source,track,portal,template').forEach(n=>n.remove());
 {let bl=0;d.querySelectorAll('a[href],area[href]').forEach(a=>{const v=(a.getAttribute('href')||'').replace(/[\s\u0000-\u001f]/g,'');if(/^\/\//.test(v)){a.setAttribute('href','https:'+v);a.setAttribute('target','_blank');a.setAttribute('rel','noopener noreferrer nofollow')}else if(/^(https?:|mailto:|tel:)/i.test(v)){a.setAttribute('target','_blank');a.setAttribute('rel','noopener noreferrer nofollow')}else if(!v||v[0]==='#'||!/^[a-z][a-z0-9+.-]*:/i.test(v)){a.removeAttribute('href')}else{a.removeAttribute('href');bl++}});cleanMail.blocked=bl}
 d.querySelectorAll('*').forEach(n=>{for(const a of Array.from(n.attributes)){const k=a.name.toLowerCase(),v=a.value.replace(/[\s\u0000-\u001f]/g,'').toLowerCase();
  if(k.startsWith('on')||((k==='href'||k==='src'||k==='action'||k==='formaction'||k==='xlink:href')&&/^(javascript|vbscript|data:text)/.test(v)))n.removeAttribute(a.name)}});
 return st+(d.body?d.body.innerHTML:'')}
function mountMail(rb,html,img){rb.textContent='';const clean=cleanMail(html);rb._clean=clean;rb._blocked=cleanMail.blocked||0;rb._img=!!img;
 if(!img&&/<img[^>]+src\s*=\s*["']?\s*(?:https?:)?\/\/|url\(\s*["']?\s*(?:https?:)?\/\//i.test(html)){const b=document.createElement('div');b.className='imgb';const m=document.createElement('span');m.textContent=t('img_blocked');const x=document.createElement('button');x.className='btn s';x.textContent=t('img_load');x.onclick=()=>mountMail(rb,html,true);b.append(m,x);rb.appendChild(b)}
 const fr=document.createElement('iframe');fr.setAttribute('sandbox','allow-same-origin allow-popups allow-popups-to-escape-sandbox');fr.setAttribute('referrerpolicy','no-referrer');fr.title=t('mail_body');
 fr.srcdoc='<meta http-equiv="Content-Security-Policy" content="'+MAIL_CSP(img)+'"><meta name="referrer" content="no-referrer"><base target="_blank"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui,sans-serif;word-break:break-word;margin:14px;font-size:'+readerFs()+'px}img{max-width:100%;height:auto}</style>'+clean;
 fr.onload=()=>{try{fr.style.height=fr.contentDocument.documentElement.scrollHeight+'px'}catch(e){}};rb.appendChild(fr)}
async function openMsg(id,quiet){openId=id;render();const m=msgs.find(x=>x.id===id)||{};cur=m;
 $('ph').style.display='none';$('rd').style.display='flex';$('reader').classList.add('open');
 $('rs').textContent=m.subject||t('nosub');$('rf').textContent=t('from')+' '+(m.name?m.name+' <'+m.from+'>':m.from||'')+' · '+new Date(m.ts).toLocaleString();
 if(quiet)return;$('rb').textContent=t('loading');$('rb')._clean=null;$('rb')._plain='';if(AN[id]){SM=AN[id];SMP=false}else{SM=null;SMP=true}renderSmart();const a0=S&&S.address;
 try{const f=await fetchFull(id);if(openId!==id||!S||S.address!==a0)return;const html=f.html,text=f.text;const rb=$('rb');rb.innerHTML='';rb._clean=null;rb._plain='';
  if(html){mountMail(rb,html,false)}
  else{const p=document.createElement('pre');p.textContent=text||t('empty');rb.appendChild(p)}
  rb._plain=text||html.replace(/<style[\s\S]*?<\/style>/gi,'').replace(/<[^>]+>/g,' ');bodyIndex.set(String(id),(rb._plain||'').toLowerCase());
  const an=AN[id]||await analyzeId(id,f);if(openId!==id)return;markRead(id);SM=an;SMP=false;renderSmart();render()}
 catch(e){SMP=false;SM=null;renderSmart();$('rb').textContent=t('loadfail')}}
function closeReader(){const previous=openId;openId=null;cur=null;SM=null;SMP=false;renderSmart();$('reader').classList.remove('open');$('rd').style.display='none';$('ph').style.display='';render();if(previous){const item=$('list').querySelector('[data-id="'+CSS.escape(previous)+'"]');if(item&&matchMedia('(max-width:860px)').matches)item.focus()}}
$('bBack').onclick=closeReader;
$('bOtp').onclick=()=>{if(SMP){toast(t('s_ing'));return}if(SM&&SM.otp){cpOtp(SM.otp.code);return}toast(t('s_none'),true)};
$('bRep').onclick=()=>{$('rwho').value=cur?cur.from:'';$('rtype').value='spam';$('rIncludeAddress').checked=false;location.hash='#/report'};
function notify(m){FRESH.add(m.id);tmEmit('tm:mail-new',m);$('ntS').textContent=m.subject||t('nosub');$('ntF').textContent=t('from')+' '+m.from;const n=$('nt');n.style.display='block';n.classList.remove('recv');void n.offsetWidth;n.classList.add('recv');const cn=$('cnt');cn.classList.remove('pop');void cn.offsetWidth;cn.classList.add('pop');n.onclick=()=>{n.style.display='none';location.hash='#/home';openMsg(m.id)};clearTimeout(n._t);n._t=setTimeout(()=>n.style.display='none',5000)}
$('bGen').onclick=()=>{if(S&&S.expires>Date.now()&&!confirm(t('confgen')))return;create()};
$('bDel').onclick=async()=>{if(!S){toast(t('noinbox'),true);return}if(!confirm(t(S.mode==='nz'?'confdel':'x_confdel_local')))return;const a=S.address,md=S.mode;rcRemove(a);stopTimers();S=null;tmEmit('tm:session-end');store.set('tm_session',null);msgs=[];seen.clear();AN={};render();closeReader();$('addr').textContent=t('noinbox');$('exp').textContent='';status('');
 if(md!=='nz'){toast(t('deleted_local'));return}try{await api('/api/inbox/'+encodeURIComponent(a),{method:'DELETE'});toast(t('deleted'))}catch(e){toast(t('delfail'),true)}};
$('bCopy').onclick=()=>S?copy(S.address,t('copied')):toast(t('nocopy'),true);
let lock=false;$('bRef').onclick=async()=>{if(lock)return;lock=true;$('bRef').disabled=true;$('bRef').classList.add('busy');let f;try{f=await poll()}finally{$('bRef').classList.remove('busy')}toast(fails?t('refresh_fail'):f?t('newrecv'):t('nonew'),!!fails);setTimeout(()=>{lock=false;$('bRef').disabled=false},4000)};
function buildReportBody(){
 const d=$('rdet').value.trim();if(!d)return'';
 const ty=$('rtype').selectedOptions[0].textContent;
 const lines=[ty,''];
 const sender=$('rwho').value.trim();if(sender)lines.push('Sender/address: '+sender);
 if($('rIncludeAddress').checked&&S&&Number(S.expires)>Date.now())lines.push('My TachiMail address: '+S.address);
 lines.push('',d,'','—','TachiMail report');
 return lines.join('\n');
}
$('bCopyReport').onclick=()=>{const body=buildReportBody();if($('rdet').value.trim().length<5){toast(t('r_min'),true);$('rdet').focus();return}copy(body,t('r_copy_done')||'Report details copied')};
$('rform').onsubmit=e=>{e.preventDefault();const d=$('rdet').value.trim();if(d.length<5){toast(t('r_min'),true);$('rdet').focus();return}
 const ty=$('rtype').selectedOptions[0].textContent;const body=buildReportBody();
 location.href='mailto:tachimail10@gmail.com?subject='+encodeURIComponent('TachiMail report: '+ty)+'&body='+encodeURIComponent(body)};

addEventListener('keydown',e=>{if(e.key==='Escape'){$('links').classList.remove('open');$('more').classList.remove('open');if(openId&&matchMedia('(max-width:860px)').matches)closeReader()}});
/* ===== v4 homepage interactions (UI only — the mail engine below is untouched) ===== */
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let pendingGoto=null;
function scrollToId(id){const el=$(id);if(!el)return;const y=id==='hero'?0:el.getBoundingClientRect().top+scrollY-76;scrollTo({top:Math.max(0,y),behavior:reducedMotion()?'auto':'smooth'})}
function goHome(id){if($('p-home').classList.contains('on'))scrollToId(id);else{pendingGoto=id;location.hash='#/home'}}
function goGenerator(){goHome('hero');setTimeout(()=>{if(!S&&!busy)create();const b=$('bCopy');if(b)b.focus({preventScroll:true})},reducedMotion()?60:520)}
$('bNavCta').onclick=()=>{$('links').classList.remove('open');goGenerator()};
$('bFinalCta').onclick=goGenerator;
document.addEventListener('click',e=>{const a=e.target.closest('[data-goto]');if(!a)return;e.preventDefault();$('links').classList.remove('open');goHome(a.dataset.goto)});

/* header: scrolled state, mobile-menu bookkeeping (works for every code path that toggles .open) */
(function(){const nav=document.querySelector('.nav');const sc=()=>nav.classList.toggle('scrolled',scrollY>8);addEventListener('scroll',sc,{passive:true});sc();
 const sync=()=>{const o=$('links').classList.contains('open');document.body.classList.toggle('menu-open',o&&matchMedia('(max-width:940px)').matches);$('bMenu').setAttribute('aria-expanded',String(o))};
 new MutationObserver(sync).observe($('links'),{attributes:true,attributeFilter:['class']});
 new MutationObserver(()=>$('bMore').setAttribute('aria-expanded',String($('more').classList.contains('open')))).observe($('more'),{attributes:true,attributeFilter:['class']});
 addEventListener('resize',()=>{if(innerWidth>940)$('links').classList.remove('open');sync()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&$('links').classList.contains('open')&&matchMedia('(max-width:940px)').matches)$('bMenu').focus()},true)})();

/* why TachiMail list: reuses the existing feature copy so both languages stay in sync */
function renderWhy(){const f=t('feat'),items=[['inbox',t('w1t'),t('w1d')],['shield',f[3][1],f[3][2]],['globe',f[4][1],f[4][2]],['sun',f[5][1],f[5][2]]];
 $('whyList').innerHTML=items.map(x=>`<li><span class="ic"><svg class="i" data-ic="${x[0]}"></svg></span><div><h3>${esc(x[1])}</h3><p>${esc(x[2])}</p></div></li>`).join('')}

/* FAQ preview: accessible accordion (button + aria-expanded + aria-controls), one panel open at a time */
const FAQ_PREVIEW=[0,2,4,9,6];let faqOpen=-1;
function renderFaqPreview(){const root=$('faqPreview');if(!root)return;const f=t('faq');
 root.innerHTML=FAQ_PREVIEW.map((idx,n)=>{const q=f[idx];if(!q)return'';const o=n===faqOpen;
  return`<div class="acc-item${o?' open':''}"><h3><button class="acc-btn" type="button" id="fpb${n}" aria-expanded="${o}" aria-controls="fpp${n}"><span>${q[1]}</span><i aria-hidden="true"><svg class="i" viewBox="0 0 24 24">${IC.plus}</svg></i></button></h3><div class="acc-panel" id="fpp${n}" role="region" aria-labelledby="fpb${n}"><div><p>${q[2]}</p></div></div></div>`}).join('')}
$('faqPreview').addEventListener('click',e=>{const b=e.target.closest('.acc-btn');if(!b)return;const n=Number(b.id.slice(3));faqOpen=faqOpen===n?-1:n;
 [...$('faqPreview').children].forEach((it,i)=>{const o=i===faqOpen;it.classList.toggle('open',o);const bt=it.querySelector('.acc-btn');if(bt)bt.setAttribute('aria-expanded',String(o))})});

/* reviews: swipe support (horizontal intent only, so vertical scrolling is never trapped) */
(function(){const st=document.querySelector('.reviews-stage');let x0=null,y0=null;
 st.addEventListener('touchstart',e=>{const p=e.touches[0];x0=p.clientX;y0=p.clientY},{passive:true});
 st.addEventListener('touchend',e=>{if(x0==null)return;const p=e.changedTouches[0],dx=p.clientX-x0,dy=p.clientY-y0;x0=null;
  if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.4){homeReviewIndex+=dx<0?1:-1;renderHomeReviews();restartHomeReviewTimer()}},{passive:true});
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{reviewsVisible=es[0].isIntersecting}).observe($('homeReviews'))})();
/* ===== v4.1 icon micro-interactions (state only; visuals live in CSS) ===== */
let lastBtn=null,lastBtnAt=0;
document.addEventListener('click',e=>{lastBtn=e.target.closest('button,a');lastBtnAt=Date.now()},true);
/* briefly swap a button's icon for a check (success) or alert (error); the toast carries the same message as text */
function flashIcon(btn,type){
 const svg=btn&&btn.querySelector('svg.i');if(!svg||svg.dataset.flash)return;
 const keep=svg.innerHTML,ic=svg.dataset.ic;svg.dataset.flash='1';
 svg.innerHTML=type==='ok'?IC.check:IC.alert;svg.classList.add(type==='ok'?'is-ok':'is-err');
 setTimeout(()=>{svg.innerHTML=ic&&IC[ic]?IC[ic]:keep;svg.classList.remove('is-ok','is-err');delete svg.dataset.flash},1400)}
/* ===== v4.2 footer behaviour ===== */
$('bTop').onclick=()=>{scrollTo({top:0,behavior:reducedMotion()?'auto':'smooth'});const b=document.querySelector('.brand');if(b)setTimeout(()=>b.focus({preventScroll:true}),reducedMotion()?0:450)};
const FRESH=new Set();
/* QR encoder: "QRCode for JavaScript" by Kazuhiko Arase, MIT licence (https://opensource.org/licenses/MIT), Copyright (c) 2009 Kazuhiko Arase.
   Vendored from qrcode-terminal 0.12.0 (vendor/QRCode). "QR Code" is a registered trademark of DENSO WAVE INCORPORATED. Runs locally; nothing is sent anywhere. */
const TMQR=(function(){const M={},C={};function R(n){n=n.replace("./","");if(!C[n]){const m={exports:{}};C[n]=m;M[n](m,m.exports,R)}return C[n].exports}
M['QRMode']=function(module,exports,require){module.exports = {
MODE_NUMBER :       1 << 0,
MODE_ALPHA_NUM :    1 << 1,
MODE_8BIT_BYTE :    1 << 2,
MODE_KANJI :        1 << 3
};
};
M['QRErrorCorrectLevel']=function(module,exports,require){module.exports = {
L : 1,
M : 0,
Q : 3,
H : 2
};
};
M['QRMath']=function(module,exports,require){var QRMath = {
glog : function(n) {
if (n < 1) {
throw new Error("glog(" + n + ")");
}
return QRMath.LOG_TABLE[n];
},
gexp : function(n) {
while (n < 0) {
n += 255;
}
while (n >= 256) {
n -= 255;
}
return QRMath.EXP_TABLE[n];
},
EXP_TABLE : new Array(256),
LOG_TABLE : new Array(256)
};
for (var i = 0; i < 8; i++) {
QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
^ QRMath.EXP_TABLE[i - 5]
^ QRMath.EXP_TABLE[i - 6]
^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}
module.exports = QRMath;
};
M['QRPolynomial']=function(module,exports,require){var QRMath = require('./QRMath');
function QRPolynomial(num, shift) {
if (num.length === undefined) {
throw new Error(num.length + "/" + shift);
}
var offset = 0;
while (offset < num.length && num[offset] === 0) {
offset++;
}
this.num = new Array(num.length - offset + shift);
for (var i = 0; i < num.length - offset; i++) {
this.num[i] = num[i + offset];
}
}
QRPolynomial.prototype = {
get : function(index) {
return this.num[index];
},
getLength : function() {
return this.num.length;
},
multiply : function(e) {
var num = new Array(this.getLength() + e.getLength() - 1);
for (var i = 0; i < this.getLength(); i++) {
for (var j = 0; j < e.getLength(); j++) {
num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
}
}
return new QRPolynomial(num, 0);
},
mod : function(e) {
if (this.getLength() - e.getLength() < 0) {
return this;
}
var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
var num = new Array(this.getLength() );
for (var i = 0; i < this.getLength(); i++) {
num[i] = this.get(i);
}
for (var x = 0; x < e.getLength(); x++) {
num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
}
return new QRPolynomial(num, 0).mod(e);
}
};
module.exports = QRPolynomial;
};
M['QRMaskPattern']=function(module,exports,require){module.exports = {
PATTERN000 : 0,
PATTERN001 : 1,
PATTERN010 : 2,
PATTERN011 : 3,
PATTERN100 : 4,
PATTERN101 : 5,
PATTERN110 : 6,
PATTERN111 : 7
};
};
M['QRUtil']=function(module,exports,require){var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');
var QRUtil = {
PATTERN_POSITION_TABLE : [
[],
[6, 18],
[6, 22],
[6, 26],
[6, 30],
[6, 34],
[6, 22, 38],
[6, 24, 42],
[6, 26, 46],
[6, 28, 50],
[6, 30, 54],
[6, 32, 58],
[6, 34, 62],
[6, 26, 46, 66],
[6, 26, 48, 70],
[6, 26, 50, 74],
[6, 30, 54, 78],
[6, 30, 56, 82],
[6, 30, 58, 86],
[6, 34, 62, 90],
[6, 28, 50, 72, 94],
[6, 26, 50, 74, 98],
[6, 30, 54, 78, 102],
[6, 28, 54, 80, 106],
[6, 32, 58, 84, 110],
[6, 30, 58, 86, 114],
[6, 34, 62, 90, 118],
[6, 26, 50, 74, 98, 122],
[6, 30, 54, 78, 102, 126],
[6, 26, 52, 78, 104, 130],
[6, 30, 56, 82, 108, 134],
[6, 34, 60, 86, 112, 138],
[6, 30, 58, 86, 114, 142],
[6, 34, 62, 90, 118, 146],
[6, 30, 54, 78, 102, 126, 150],
[6, 24, 50, 76, 102, 128, 154],
[6, 28, 54, 80, 106, 132, 158],
[6, 32, 58, 84, 110, 136, 162],
[6, 26, 54, 82, 110, 138, 166],
[6, 30, 58, 86, 114, 142, 170]
],
G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),
getBCHTypeInfo : function(data) {
var d = data << 10;
while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );
}
return ( (data << 10) | d) ^ QRUtil.G15_MASK;
},
getBCHTypeNumber : function(data) {
var d = data << 12;
while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );
}
return (data << 12) | d;
},
getBCHDigit : function(data) {
var digit = 0;
while (data !== 0) {
digit++;
data >>>= 1;
}
return digit;
},
getPatternPosition : function(typeNumber) {
return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
},
getMask : function(maskPattern, i, j) {
switch (maskPattern) {
case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
case QRMaskPattern.PATTERN001 : return i % 2 === 0;
case QRMaskPattern.PATTERN010 : return j % 3 === 0;
case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;
default :
throw new Error("bad maskPattern:" + maskPattern);
}
},
getErrorCorrectPolynomial : function(errorCorrectLength) {
var a = new QRPolynomial([1], 0);
for (var i = 0; i < errorCorrectLength; i++) {
a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
}
return a;
},
getLengthInBits : function(mode, type) {
if (1 <= type && type < 10) {
switch(mode) {
case QRMode.MODE_NUMBER     : return 10;
case QRMode.MODE_ALPHA_NUM  : return 9;
case QRMode.MODE_8BIT_BYTE  : return 8;
case QRMode.MODE_KANJI      : return 8;
default :
throw new Error("mode:" + mode);
}
} else if (type < 27) {
switch(mode) {
case QRMode.MODE_NUMBER     : return 12;
case QRMode.MODE_ALPHA_NUM  : return 11;
case QRMode.MODE_8BIT_BYTE  : return 16;
case QRMode.MODE_KANJI      : return 10;
default :
throw new Error("mode:" + mode);
}
} else if (type < 41) {
switch(mode) {
case QRMode.MODE_NUMBER     : return 14;
case QRMode.MODE_ALPHA_NUM  : return 13;
case QRMode.MODE_8BIT_BYTE  : return 16;
case QRMode.MODE_KANJI      : return 12;
default :
throw new Error("mode:" + mode);
}
} else {
throw new Error("type:" + type);
}
},
getLostPoint : function(qrCode) {
var moduleCount = qrCode.getModuleCount();
var lostPoint = 0;
var row = 0;
var col = 0;
for (row = 0; row < moduleCount; row++) {
for (col = 0; col < moduleCount; col++) {
var sameCount = 0;
var dark = qrCode.isDark(row, col);
for (var r = -1; r <= 1; r++) {
if (row + r < 0 || moduleCount <= row + r) {
continue;
}
for (var c = -1; c <= 1; c++) {
if (col + c < 0 || moduleCount <= col + c) {
continue;
}
if (r === 0 && c === 0) {
continue;
}
if (dark === qrCode.isDark(row + r, col + c) ) {
sameCount++;
}
}
}
if (sameCount > 5) {
lostPoint += (3 + sameCount - 5);
}
}
}
for (row = 0; row < moduleCount - 1; row++) {
for (col = 0; col < moduleCount - 1; col++) {
var count = 0;
if (qrCode.isDark(row,     col    ) ) count++;
if (qrCode.isDark(row + 1, col    ) ) count++;
if (qrCode.isDark(row,     col + 1) ) count++;
if (qrCode.isDark(row + 1, col + 1) ) count++;
if (count === 0 || count === 4) {
lostPoint += 3;
}
}
}
for (row = 0; row < moduleCount; row++) {
for (col = 0; col < moduleCount - 6; col++) {
if (qrCode.isDark(row, col) &&
!qrCode.isDark(row, col + 1) &&
qrCode.isDark(row, col + 2) &&
qrCode.isDark(row, col + 3) &&
qrCode.isDark(row, col + 4) &&
!qrCode.isDark(row, col + 5) &&
qrCode.isDark(row, col + 6) ) {
lostPoint += 40;
}
}
}
for (col = 0; col < moduleCount; col++) {
for (row = 0; row < moduleCount - 6; row++) {
if (qrCode.isDark(row, col) &&
!qrCode.isDark(row + 1, col) &&
qrCode.isDark(row + 2, col) &&
qrCode.isDark(row + 3, col) &&
qrCode.isDark(row + 4, col) &&
!qrCode.isDark(row + 5, col) &&
qrCode.isDark(row + 6, col) ) {
lostPoint += 40;
}
}
}
var darkCount = 0;
for (col = 0; col < moduleCount; col++) {
for (row = 0; row < moduleCount; row++) {
if (qrCode.isDark(row, col) ) {
darkCount++;
}
}
}
var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
lostPoint += ratio * 10;
return lostPoint;
}
};
module.exports = QRUtil;
};
M['QRRSBlock']=function(module,exports,require){var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');
function QRRSBlock(totalCount, dataCount) {
this.totalCount = totalCount;
this.dataCount  = dataCount;
}
QRRSBlock.RS_BLOCK_TABLE = [
[1, 26, 19],
[1, 26, 16],
[1, 26, 13],
[1, 26, 9],
[1, 44, 34],
[1, 44, 28],
[1, 44, 22],
[1, 44, 16],
[1, 70, 55],
[1, 70, 44],
[2, 35, 17],
[2, 35, 13],
[1, 100, 80],
[2, 50, 32],
[2, 50, 24],
[4, 25, 9],
[1, 134, 108],
[2, 67, 43],
[2, 33, 15, 2, 34, 16],
[2, 33, 11, 2, 34, 12],
[2, 86, 68],
[4, 43, 27],
[4, 43, 19],
[4, 43, 15],
[2, 98, 78],
[4, 49, 31],
[2, 32, 14, 4, 33, 15],
[4, 39, 13, 1, 40, 14],
[2, 121, 97],
[2, 60, 38, 2, 61, 39],
[4, 40, 18, 2, 41, 19],
[4, 40, 14, 2, 41, 15],
[2, 146, 116],
[3, 58, 36, 2, 59, 37],
[4, 36, 16, 4, 37, 17],
[4, 36, 12, 4, 37, 13],
[2, 86, 68, 2, 87, 69],
[4, 69, 43, 1, 70, 44],
[6, 43, 19, 2, 44, 20],
[6, 43, 15, 2, 44, 16],
[4, 101, 81],
[1, 80, 50, 4, 81, 51],
[4, 50, 22, 4, 51, 23],
[3, 36, 12, 8, 37, 13],
[2, 116, 92, 2, 117, 93],
[6, 58, 36, 2, 59, 37],
[4, 46, 20, 6, 47, 21],
[7, 42, 14, 4, 43, 15],
[4, 133, 107],
[8, 59, 37, 1, 60, 38],
[8, 44, 20, 4, 45, 21],
[12, 33, 11, 4, 34, 12],
[3, 145, 115, 1, 146, 116],
[4, 64, 40, 5, 65, 41],
[11, 36, 16, 5, 37, 17],
[11, 36, 12, 5, 37, 13],
[5, 109, 87, 1, 110, 88],
[5, 65, 41, 5, 66, 42],
[5, 54, 24, 7, 55, 25],
[11, 36, 12],
[5, 122, 98, 1, 123, 99],
[7, 73, 45, 3, 74, 46],
[15, 43, 19, 2, 44, 20],
[3, 45, 15, 13, 46, 16],
[1, 135, 107, 5, 136, 108],
[10, 74, 46, 1, 75, 47],
[1, 50, 22, 15, 51, 23],
[2, 42, 14, 17, 43, 15],
[5, 150, 120, 1, 151, 121],
[9, 69, 43, 4, 70, 44],
[17, 50, 22, 1, 51, 23],
[2, 42, 14, 19, 43, 15],
[3, 141, 113, 4, 142, 114],
[3, 70, 44, 11, 71, 45],
[17, 47, 21, 4, 48, 22],
[9, 39, 13, 16, 40, 14],
[3, 135, 107, 5, 136, 108],
[3, 67, 41, 13, 68, 42],
[15, 54, 24, 5, 55, 25],
[15, 43, 15, 10, 44, 16],
[4, 144, 116, 4, 145, 117],
[17, 68, 42],
[17, 50, 22, 6, 51, 23],
[19, 46, 16, 6, 47, 17],
[2, 139, 111, 7, 140, 112],
[17, 74, 46],
[7, 54, 24, 16, 55, 25],
[34, 37, 13],
[4, 151, 121, 5, 152, 122],
[4, 75, 47, 14, 76, 48],
[11, 54, 24, 14, 55, 25],
[16, 45, 15, 14, 46, 16],
[6, 147, 117, 4, 148, 118],
[6, 73, 45, 14, 74, 46],
[11, 54, 24, 16, 55, 25],
[30, 46, 16, 2, 47, 17],
[8, 132, 106, 4, 133, 107],
[8, 75, 47, 13, 76, 48],
[7, 54, 24, 22, 55, 25],
[22, 45, 15, 13, 46, 16],
[10, 142, 114, 2, 143, 115],
[19, 74, 46, 4, 75, 47],
[28, 50, 22, 6, 51, 23],
[33, 46, 16, 4, 47, 17],
[8, 152, 122, 4, 153, 123],
[22, 73, 45, 3, 74, 46],
[8, 53, 23, 26, 54, 24],
[12, 45, 15, 28, 46, 16],
[3, 147, 117, 10, 148, 118],
[3, 73, 45, 23, 74, 46],
[4, 54, 24, 31, 55, 25],
[11, 45, 15, 31, 46, 16],
[7, 146, 116, 7, 147, 117],
[21, 73, 45, 7, 74, 46],
[1, 53, 23, 37, 54, 24],
[19, 45, 15, 26, 46, 16],
[5, 145, 115, 10, 146, 116],
[19, 75, 47, 10, 76, 48],
[15, 54, 24, 25, 55, 25],
[23, 45, 15, 25, 46, 16],
[13, 145, 115, 3, 146, 116],
[2, 74, 46, 29, 75, 47],
[42, 54, 24, 1, 55, 25],
[23, 45, 15, 28, 46, 16],
[17, 145, 115],
[10, 74, 46, 23, 75, 47],
[10, 54, 24, 35, 55, 25],
[19, 45, 15, 35, 46, 16],
[17, 145, 115, 1, 146, 116],
[14, 74, 46, 21, 75, 47],
[29, 54, 24, 19, 55, 25],
[11, 45, 15, 46, 46, 16],
[13, 145, 115, 6, 146, 116],
[14, 74, 46, 23, 75, 47],
[44, 54, 24, 7, 55, 25],
[59, 46, 16, 1, 47, 17],
[12, 151, 121, 7, 152, 122],
[12, 75, 47, 26, 76, 48],
[39, 54, 24, 14, 55, 25],
[22, 45, 15, 41, 46, 16],
[6, 151, 121, 14, 152, 122],
[6, 75, 47, 34, 76, 48],
[46, 54, 24, 10, 55, 25],
[2, 45, 15, 64, 46, 16],
[17, 152, 122, 4, 153, 123],
[29, 74, 46, 14, 75, 47],
[49, 54, 24, 10, 55, 25],
[24, 45, 15, 46, 46, 16],
[4, 152, 122, 18, 153, 123],
[13, 74, 46, 32, 75, 47],
[48, 54, 24, 14, 55, 25],
[42, 45, 15, 32, 46, 16],
[20, 147, 117, 4, 148, 118],
[40, 75, 47, 7, 76, 48],
[43, 54, 24, 22, 55, 25],
[10, 45, 15, 67, 46, 16],
[19, 148, 118, 6, 149, 119],
[18, 75, 47, 31, 76, 48],
[34, 54, 24, 34, 55, 25],
[20, 45, 15, 61, 46, 16]
];
QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
if (rsBlock === undefined) {
throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
}
var length = rsBlock.length / 3;
var list = [];
for (var i = 0; i < length; i++) {
var count = rsBlock[i * 3 + 0];
var totalCount = rsBlock[i * 3 + 1];
var dataCount  = rsBlock[i * 3 + 2];
for (var j = 0; j < count; j++) {
list.push(new QRRSBlock(totalCount, dataCount) );
}
}
return list;
};
QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {
switch(errorCorrectLevel) {
case QRErrorCorrectLevel.L :
return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
case QRErrorCorrectLevel.M :
return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
case QRErrorCorrectLevel.Q :
return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
case QRErrorCorrectLevel.H :
return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
default :
return undefined;
}
};
module.exports = QRRSBlock;
};
M['QRBitBuffer']=function(module,exports,require){function QRBitBuffer() {
this.buffer = [];
this.length = 0;
}
QRBitBuffer.prototype = {
get : function(index) {
var bufIndex = Math.floor(index / 8);
return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
},
put : function(num, length) {
for (var i = 0; i < length; i++) {
this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
}
},
getLengthInBits : function() {
return this.length;
},
putBit : function(bit) {
var bufIndex = Math.floor(this.length / 8);
if (this.buffer.length <= bufIndex) {
this.buffer.push(0);
}
if (bit) {
this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
}
this.length++;
}
};
module.exports = QRBitBuffer;
};
M['QR8bitByte']=function(module,exports,require){var QRMode = require('./QRMode');
function QR8bitByte(data) {
this.mode = QRMode.MODE_8BIT_BYTE;
this.data = data;
}
QR8bitByte.prototype = {
getLength : function() {
return this.data.length;
},
write : function(buffer) {
for (var i = 0; i < this.data.length; i++) {
buffer.put(this.data.charCodeAt(i), 8);
}
}
};
module.exports = QR8bitByte;
};
M['index']=function(module,exports,require){var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');
function QRCode(typeNumber, errorCorrectLevel) {
this.typeNumber = typeNumber;
this.errorCorrectLevel = errorCorrectLevel;
this.modules = null;
this.moduleCount = 0;
this.dataCache = null;
this.dataList = [];
}
QRCode.prototype = {
addData : function(data) {
var newData = new QR8bitByte(data);
this.dataList.push(newData);
this.dataCache = null;
},
isDark : function(row, col) {
if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
throw new Error(row + "," + col);
}
return this.modules[row][col];
},
getModuleCount : function() {
return this.moduleCount;
},
make : function() {
if (this.typeNumber < 1 ){
var typeNumber = 1;
for (typeNumber = 1; typeNumber < 40; typeNumber++) {
var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);
var buffer = new QRBitBuffer();
var totalDataCount = 0;
for (var i = 0; i < rsBlocks.length; i++) {
totalDataCount += rsBlocks[i].dataCount;
}
for (var x = 0; x < this.dataList.length; x++) {
var data = this.dataList[x];
buffer.put(data.mode, 4);
buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
data.write(buffer);
}
if (buffer.getLengthInBits() <= totalDataCount * 8)
break;
}
this.typeNumber = typeNumber;
}
this.makeImpl(false, this.getBestMaskPattern() );
},
makeImpl : function(test, maskPattern) {
this.moduleCount = this.typeNumber * 4 + 17;
this.modules = new Array(this.moduleCount);
for (var row = 0; row < this.moduleCount; row++) {
this.modules[row] = new Array(this.moduleCount);
for (var col = 0; col < this.moduleCount; col++) {
this.modules[row][col] = null;//(col + row) % 3;
}
}
this.setupPositionProbePattern(0, 0);
this.setupPositionProbePattern(this.moduleCount - 7, 0);
this.setupPositionProbePattern(0, this.moduleCount - 7);
this.setupPositionAdjustPattern();
this.setupTimingPattern();
this.setupTypeInfo(test, maskPattern);
if (this.typeNumber >= 7) {
this.setupTypeNumber(test);
}
if (this.dataCache === null) {
this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
}
this.mapData(this.dataCache, maskPattern);
},
setupPositionProbePattern : function(row, col)  {
for (var r = -1; r <= 7; r++) {
if (row + r <= -1 || this.moduleCount <= row + r) continue;
for (var c = -1; c <= 7; c++) {
if (col + c <= -1 || this.moduleCount <= col + c) continue;
if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) ||
(0 <= c && c <= 6 && (r === 0 || r === 6) ) ||
(2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
this.modules[row + r][col + c] = true;
} else {
this.modules[row + r][col + c] = false;
}
}
}
},
getBestMaskPattern : function() {
var minLostPoint = 0;
var pattern = 0;
for (var i = 0; i < 8; i++) {
this.makeImpl(true, i);
var lostPoint = QRUtil.getLostPoint(this);
if (i === 0 || minLostPoint >  lostPoint) {
minLostPoint = lostPoint;
pattern = i;
}
}
return pattern;
},
createMovieClip : function(target_mc, instance_name, depth) {
var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
var cs = 1;
this.make();
for (var row = 0; row < this.modules.length; row++) {
var y = row * cs;
for (var col = 0; col < this.modules[row].length; col++) {
var x = col * cs;
var dark = this.modules[row][col];
if (dark) {
qr_mc.beginFill(0, 100);
qr_mc.moveTo(x, y);
qr_mc.lineTo(x + cs, y);
qr_mc.lineTo(x + cs, y + cs);
qr_mc.lineTo(x, y + cs);
qr_mc.endFill();
}
}
}
return qr_mc;
},
setupTimingPattern : function() {
for (var r = 8; r < this.moduleCount - 8; r++) {
if (this.modules[r][6] !== null) {
continue;
}
this.modules[r][6] = (r % 2 === 0);
}
for (var c = 8; c < this.moduleCount - 8; c++) {
if (this.modules[6][c] !== null) {
continue;
}
this.modules[6][c] = (c % 2 === 0);
}
},
setupPositionAdjustPattern : function() {
var pos = QRUtil.getPatternPosition(this.typeNumber);
for (var i = 0; i < pos.length; i++) {
for (var j = 0; j < pos.length; j++) {
var row = pos[i];
var col = pos[j];
if (this.modules[row][col] !== null) {
continue;
}
for (var r = -2; r <= 2; r++) {
for (var c = -2; c <= 2; c++) {
if (Math.abs(r) === 2 ||
Math.abs(c) === 2 ||
(r === 0 && c === 0) ) {
this.modules[row + r][col + c] = true;
} else {
this.modules[row + r][col + c] = false;
}
}
}
}
}
},
setupTypeNumber : function(test) {
var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
var mod;
for (var i = 0; i < 18; i++) {
mod = (!test && ( (bits >> i) & 1) === 1);
this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
}
for (var x = 0; x < 18; x++) {
mod = (!test && ( (bits >> x) & 1) === 1);
this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
}
},
setupTypeInfo : function(test, maskPattern) {
var data = (this.errorCorrectLevel << 3) | maskPattern;
var bits = QRUtil.getBCHTypeInfo(data);
var mod;
for (var v = 0; v < 15; v++) {
mod = (!test && ( (bits >> v) & 1) === 1);
if (v < 6) {
this.modules[v][8] = mod;
} else if (v < 8) {
this.modules[v + 1][8] = mod;
} else {
this.modules[this.moduleCount - 15 + v][8] = mod;
}
}
for (var h = 0; h < 15; h++) {
mod = (!test && ( (bits >> h) & 1) === 1);
if (h < 8) {
this.modules[8][this.moduleCount - h - 1] = mod;
} else if (h < 9) {
this.modules[8][15 - h - 1 + 1] = mod;
} else {
this.modules[8][15 - h - 1] = mod;
}
}
this.modules[this.moduleCount - 8][8] = (!test);
},
mapData : function(data, maskPattern) {
var inc = -1;
var row = this.moduleCount - 1;
var bitIndex = 7;
var byteIndex = 0;
for (var col = this.moduleCount - 1; col > 0; col -= 2) {
if (col === 6) col--;
while (true) {
for (var c = 0; c < 2; c++) {
if (this.modules[row][col - c] === null) {
var dark = false;
if (byteIndex < data.length) {
dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
}
var mask = QRUtil.getMask(maskPattern, row, col - c);
if (mask) {
dark = !dark;
}
this.modules[row][col - c] = dark;
bitIndex--;
if (bitIndex === -1) {
byteIndex++;
bitIndex = 7;
}
}
}
row += inc;
if (row < 0 || this.moduleCount <= row) {
row -= inc;
inc = -inc;
break;
}
}
}
}
};
QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;
QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
var buffer = new QRBitBuffer();
for (var i = 0; i < dataList.length; i++) {
var data = dataList[i];
buffer.put(data.mode, 4);
buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
data.write(buffer);
}
var totalDataCount = 0;
for (var x = 0; x < rsBlocks.length; x++) {
totalDataCount += rsBlocks[x].dataCount;
}
if (buffer.getLengthInBits() > totalDataCount * 8) {
throw new Error("code length overflow. (" +
buffer.getLengthInBits() +
">" +
totalDataCount * 8 +
")");
}
if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
buffer.put(0, 4);
}
while (buffer.getLengthInBits() % 8 !== 0) {
buffer.putBit(false);
}
while (true) {
if (buffer.getLengthInBits() >= totalDataCount * 8) {
break;
}
buffer.put(QRCode.PAD0, 8);
if (buffer.getLengthInBits() >= totalDataCount * 8) {
break;
}
buffer.put(QRCode.PAD1, 8);
}
return QRCode.createBytes(buffer, rsBlocks);
};
QRCode.createBytes = function(buffer, rsBlocks) {
var offset = 0;
var maxDcCount = 0;
var maxEcCount = 0;
var dcdata = new Array(rsBlocks.length);
var ecdata = new Array(rsBlocks.length);
for (var r = 0; r < rsBlocks.length; r++) {
var dcCount = rsBlocks[r].dataCount;
var ecCount = rsBlocks[r].totalCount - dcCount;
maxDcCount = Math.max(maxDcCount, dcCount);
maxEcCount = Math.max(maxEcCount, ecCount);
dcdata[r] = new Array(dcCount);
for (var i = 0; i < dcdata[r].length; i++) {
dcdata[r][i] = 0xff & buffer.buffer[i + offset];
}
offset += dcCount;
var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);
var modPoly = rawPoly.mod(rsPoly);
ecdata[r] = new Array(rsPoly.getLength() - 1);
for (var x = 0; x < ecdata[r].length; x++) {
var modIndex = x + modPoly.getLength() - ecdata[r].length;
ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
}
}
var totalCodeCount = 0;
for (var y = 0; y < rsBlocks.length; y++) {
totalCodeCount += rsBlocks[y].totalCount;
}
var data = new Array(totalCodeCount);
var index = 0;
for (var z = 0; z < maxDcCount; z++) {
for (var s = 0; s < rsBlocks.length; s++) {
if (z < dcdata[s].length) {
data[index++] = dcdata[s][z];
}
}
}
for (var xx = 0; xx < maxEcCount; xx++) {
for (var t = 0; t < rsBlocks.length; t++) {
if (xx < ecdata[t].length) {
data[index++] = ecdata[t][xx];
}
}
}
return data;
};
module.exports = QRCode;
};
const Q=R("index"),E=R("QRErrorCorrectLevel");return function(text){const q=new Q(-1,E.M);q.addData(text);q.make();const n=q.getModuleCount(),g=[];for(let r=0;r<n;r++){g.push([]);for(let c=0;c<n;c++)g[r].push(q.isDark(r,c))}return g}})();

/* ===== v5.0: preferences, settings sheet, new-mail alerts, code chip, keyboard shortcuts ===== */
const TM_DEF={v:1,alerts:{title:true,sound:false,vibrate:false,browser:false,detail:'minimal'},codeChip:true,shortcuts:true,textSize:'m',density:'comfortable',recent:false};
function prefs(){const p=store.get('tm_prefs',null)||{};return{...TM_DEF,...p,alerts:{...TM_DEF.alerts,...(p.alerts||{})}}}
function setPref(fn){const p=prefs();fn(p);store.set('tm_prefs',p);tmEmit('tm:prefs',p)}
const tmBus=new EventTarget();
function tmEmit(n,d){try{tmBus.dispatchEvent(new CustomEvent(n,{detail:d}))}catch(e){}}
function tmOn(n,f){tmBus.addEventListener(n,e=>{try{f(e.detail)}catch(err){}})}
const $q=(s,r)=>(r||document).querySelector(s);
const tmFmt=(k,o)=>Object.keys(o||{}).reduce((s,x)=>s.replace('{'+x+'}',o[x]),t(k));
const BASE_TITLE='TachiMail';

/* ---------- alerts ---------- */
/* polling used to pause in a hidden tab; alerts only make sense if it continues, so it does while any alert channel is on */
function bgPoll(){const a=prefs().alerts;return !!(a.title||a.sound||a.vibrate||a.browser)}
let pending=0,alerted=new Set(),batch=[],batchT=null,actx=null,bc=null;
try{bc=new BroadcastChannel('tm-alerts');bc.onmessage=e=>{if(e.data&&e.data.id)alerted.add(String(e.data.id))}}catch(e){}
function setTitleCount(n){document.title=n>0?'('+n+') '+BASE_TITLE:BASE_TITLE}
function audioCtx(){if(!actx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;actx=new C()}return actx}
function chime(){const c=audioCtx();if(!c)return false;if(c.state==='suspended')c.resume().catch(()=>{});
 if(c.state!=='running'&&c.state!=='suspended')return false;
 [[880,0],[1175,.11]].forEach(([f,d])=>{const o=c.createOscillator(),g=c.createGain(),t0=c.currentTime+d;o.type='sine';o.frequency.value=f;
  g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.06,t0+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+.12);o.connect(g);g.connect(c.destination);o.start(t0);o.stop(t0+.14)});return c.state==='running'}
function showSys(list,test){
 try{if(!('Notification' in window)||Notification.permission!=='granted')return;
  const d=prefs().alerts.detail,one=list.length===1?list[0]:null;let title='TachiMail',body=one?t('al_new1'):tmFmt('al_newn',{n:list.length});
  if(test){body=t('al_testmsg')}
  else if(one&&d==='sender'){body=tmFmt('al_from',{s:one.from||''})}
  else if(one&&d==='sender-subject'){title='TachiMail · '+(one.name||one.from||'');body=String(one.subject||t('nosub')).slice(0,80)}
  const n=new Notification(title,{body,tag:'tm-new',renotify:false,silent:true});
  n.onclick=()=>{try{window.focus();location.hash='#/home';if(one&&!test)openMsg(one.id)}catch(e){}n.close()};setTimeout(()=>{try{n.close()}catch(e){}},8000)}catch(e){}}
function runAlerts(list,force){
 const p=prefs().alerts,hidden=force||document.hidden||!document.hasFocus();
 if(!force){list=list.filter(m=>!alerted.has(String(m.id)));if(!list.length)return;list.forEach(m=>{alerted.add(String(m.id));try{bc&&bc.postMessage({id:m.id})}catch(e){}})}
 let ok=true;
 if(hidden&&p.title){pending+=list.length;setTitleCount(pending);if(force)setTimeout(()=>{pending=Math.max(0,pending-list.length);setTitleCount(pending)},3000)}
 if(p.sound)ok=chime();
 if(hidden&&p.vibrate&&navigator.vibrate)try{navigator.vibrate(120)}catch(e){}
 if(hidden&&p.browser)showSys(list,force);
 return ok}
tmOn('tm:mail-new',m=>{batch.push(m);if(!batchT)batchT=setTimeout(()=>{const l=batch;batch=[];batchT=null;runAlerts(l)},400)});
tmOn('tm:session-end',()=>{alerted.clear();batch=[];clearTimeout(batchT);batchT=null;pending=0;setTitleCount(0);chipHide(true)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){pending=0;setTitleCount(0)}});
addEventListener('focus',()=>{pending=0;setTitleCount(0)});

/* ---------- code chip ---------- */
let chipEl=null,chipT=null,chipShown=new Set(),chipCur=null,chipReveal=false,chipHover=false;
const spaced=c=>String(c).split('').join(' ');
function chipHide(now){clearTimeout(chipT);if(!chipEl)return;const e=chipEl;chipEl=null;chipCur=null;e.classList.add('out');setTimeout(()=>e.remove(),now?0:160)}
function chipArm(ms){clearTimeout(chipT);chipT=setTimeout(()=>{if(chipHover||(chipEl&&chipEl.contains(document.activeElement)))return chipArm(5000);chipHide()},ms)}
function chipRender(){if(!chipEl||!chipCur)return;const a=chipCur.a,o=a.otp,svc=(a.service&&a.service.name)||'';
 const exp=Number(o.expiresAt)||0,expired=exp&&exp<=Date.now(),masked=MASK&&!chipReveal,disp=masked?'••••••':esc(o.display||o.code);
 const label=svc?tmFmt('cc_from',{s:svc}):t('cc_t');
 chipEl.innerHTML=`<svg class="i ck" data-ic="key" viewBox="0 0 24 24" aria-hidden="true">${IC.key}</svg><div class="cb"><span class="cl">${esc(label)}</span><span class="cv${expired?' dead':''}" dir="ltr">${disp}</span><span class="ce" data-oexp="${exp||''}" data-txt="${esc(o.expiryText||'')}"></span></div>`
  +(masked?`<button type="button" class="btn s cs" data-chip="show">${t('cc_show_b')}</button>`:'')
  +`<button type="button" class="btn w cp"${expired?' disabled':''} data-chip="copy"><svg class="i" data-ic="copy" viewBox="0 0 24 24" aria-hidden="true">${IC.copy}</svg><span>${t('cc_copy')}</span></button><button type="button" class="ib cx" data-chip="x" aria-label="${t('cc_close')}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC.x}</svg></button>`;
 chipEl.setAttribute('aria-label',(masked?label:label+': '+spaced(o.code)));tickOtp()}
function chipShow(id,a){if(!prefs().codeChip||!a||!a.otp||chipShown.has(id)||!S)return;chipShown.add(id);chipCur={id,a};chipReveal=false;
 if(!chipEl){chipEl=document.createElement('div');chipEl.className='chip';chipEl.setAttribute('role','status');chipEl.setAttribute('aria-live','polite');
  chipEl.addEventListener('mouseenter',()=>chipHover=true);chipEl.addEventListener('mouseleave',()=>{chipHover=false;chipArm(8000)});
  chipEl.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();chipHide()}});
  chipEl.addEventListener('click',async e=>{const b=e.target.closest('[data-chip]');if(!b||!chipCur)return;const k=b.dataset.chip;
   if(k==='x')chipHide();
   else if(k==='show'){chipReveal=true;chipRender()}
   else if(k==='copy'){const ok=await copy(chipCur.a.otp.code,t('codecopied'));if(ok&&chipEl){const sp=b.querySelector('span');if(sp)sp.textContent=t('cc_copied');chipArm(3000)}}});
  $('chipHost').appendChild(chipEl)}
 chipRender();chipArm(45000)}
tmOn('tm:code-ready',d=>chipShow(d.id,d.a));
setInterval(()=>{if(chipEl&&chipCur&&chipCur.a.otp.expiresAt&&Number(chipCur.a.otp.expiresAt)<=Date.now()&&!chipCur.dead){chipCur.dead=true;chipRender();chipArm(5000)}},1000);
function latestCode(){const l=msgs.slice().sort((x,y)=>y.ts-x.ts);for(const m of l){const a=AN[m.id];if(a&&a.otp)return a.otp.code}return null}

/* ---------- settings sheet ---------- */
const dlgOpen=d=>{try{d.showModal()}catch(e){d.setAttribute('open','')}};
let setOpener=null;
function openSettings(from){setOpener=from||document.activeElement;syncSettings();dlgOpen($('setDlg'));chipEl&&chipEl.classList.add('hid')}
function syncSettings(){const p=prefs();$('pTitle').checked=!!p.alerts.title;$('pSound').checked=!!p.alerts.sound;$('pVib').checked=!!p.alerts.vibrate;
 const perm=('Notification' in window)?Notification.permission:'unsupported';
 $('pSys').checked=!!p.alerts.browser&&perm==='granted';$('pSys').disabled=perm==='unsupported'||perm==='denied';
 $('sysHint').textContent=perm==='denied'?t('al_denied'):perm==='unsupported'?t('al_unsup'):'';
 $('rVib').style.display=navigator.vibrate?'':'none';
 document.querySelectorAll('input[name=pDet]').forEach(r=>{r.checked=r.value===p.alerts.detail;r.disabled=!$('pSys').checked});$('detF').classList.toggle('off',!$('pSys').checked);
 $('pChip').checked=!!p.codeChip;$('pMask').checked=!!MASK;$('pKb').checked=!!p.shortcuts}
function bindSettings(){
 $('pTitle').onchange=e=>setPref(p=>p.alerts.title=e.target.checked);
 $('pSound').onchange=e=>{setPref(p=>p.alerts.sound=e.target.checked);if(e.target.checked)chime()};
 $('pVib').onchange=e=>{setPref(p=>p.alerts.vibrate=e.target.checked);if(e.target.checked&&navigator.vibrate)try{navigator.vibrate(120)}catch(x){}};
 $('pSys').onchange=async e=>{const on=e.target.checked;
  if(!on){setPref(p=>p.alerts.browser=false);syncSettings();return}
  if(!('Notification' in window)){syncSettings();return}
  let perm=Notification.permission;
  if(perm==='default'){try{perm=await Notification.requestPermission()}catch(x){perm='denied'}}
  if(perm==='granted'){setPref(p=>p.alerts.browser=true);toast(t('al_on'))}else setPref(p=>p.alerts.browser=false);
  syncSettings()};
 document.querySelectorAll('input[name=pDet]').forEach(r=>r.onchange=()=>setPref(p=>p.alerts.detail=r.value));
 $('bTest').onclick=()=>{const ok=runAlerts([{id:'test',from:'TachiMail',subject:t('al_testmsg')}],true);$('testHint').textContent=ok===false?t('al_snd_blk'):t('al_testmsg')};
 $('pChip').onchange=e=>{setPref(p=>p.codeChip=e.target.checked);if(!e.target.checked)chipHide(true)};
 $('pMask').onchange=()=>{MASK=!MASK;store.set('tm_mask',MASK);render();renderHist();renderSmart();chipRender()};
 $('pKb').onchange=e=>setPref(p=>p.shortcuts=e.target.checked);
 $('bKbAll').onclick=()=>{$('setDlg').close();dlgOpen($('kbDlg'))};
 $('bReset').onclick=()=>{const old=store.get('tm_prefs',null);store.set('tm_prefs',null);tmEmit('tm:prefs',prefs());syncSettings();
  const x=document.createElement('div');x.className='t';x.innerHTML='<span></span><button type="button" class="btn s" style="margin-left:8px;padding:4px 10px"></button>';x.firstChild.textContent=t('set_reset_ok');x.lastChild.textContent=t('set_undo');
  x.lastChild.onclick=()=>{store.set('tm_prefs',old);tmEmit('tm:prefs',prefs());syncSettings();x.remove()};$('toasts').appendChild(x);setTimeout(()=>x.remove(),6000)};
 $('bWipe').onclick=()=>{window.tmOpenClear&&window.tmOpenClear($('bWipe'))};
 document.querySelectorAll('dialog.sheet').forEach(d=>{
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()});
  d.addEventListener('close',()=>{chipEl&&chipEl.classList.remove('hid');if(d===$('setDlg')&&setOpener&&setOpener.focus)try{setOpener.focus()}catch(e){}})});
 const gear=$('bSet');if(gear)gear.onclick=()=>openSettings(gear);
 document.addEventListener('click',e=>{const a=e.target.closest('[data-open=settings]');if(a){e.preventDefault();openSettings(a)}})}

/* ---------- keyboard shortcuts ---------- */
const vis=el=>el&&el.offsetParent!==null;
function moveSel(dir){const items=[...document.querySelectorAll('#list li')];if(!items.length)return;
 let i=items.findIndex(li=>li.dataset.id===openId);i=i<0?(dir>0?0:items.length-1):Math.max(0,Math.min(items.length-1,i+dir));
 const li=items[i];openMsg(li.dataset.id);li.scrollIntoView({block:'nearest'})}
document.addEventListener('keydown',e=>{
 if(!prefs().shortcuts||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
 if(document.querySelector('dialog[open]')){if(e.key==='?'&&$('kbDlg').open){$('kbDlg').close();e.preventDefault()}return}
 const el=document.activeElement;if(el&&(/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)||el.isContentEditable))return;
 const map={KeyC:'bCopy',KeyN:'bGen',KeyR:'bRef',KeyT:'bTheme',KeyL:'bLang'};
 if(!e.shiftKey&&map[e.code]){const b=$(map[e.code]);if(vis(b)&&!b.disabled){e.preventDefault();b.click()}return}
 if(e.key==='?'){e.preventDefault();dlgOpen($('kbDlg'));return}
 if(e.shiftKey)return;
 if(e.key==='/'){const s=$('inboxSearch');if(vis(s)){e.preventDefault();s.focus()}return}
 if(e.code==='KeyJ'||e.code==='KeyK'){if(vis($('list'))){e.preventDefault();moveSel(e.code==='KeyJ'?1:-1)}return}
 if(e.code==='KeyO'){const c=chipCur?chipCur.a.otp.code:latestCode();if(c){e.preventDefault();cpOtp(c)}return}
 if(e.key===','){e.preventDefault();openSettings(null);return}
 if(extraKeys&&extraKeys(e))e.preventDefault()});

/* ---------- language-dependent bits ---------- */
function v5Lang(){const k=(id,key,ch)=>{const b=$(id);if(b)b.title=t(key)+(ch?' ('+ch+')':'')};
 k('bCopy','copy','C');k('bGen','gen','N');k('bRef','refresh','R');
 [['bCopy','C'],['bGen','N'],['bRef','R']].forEach(([i,c])=>$(i)&&$(i).setAttribute('aria-keyshortcuts',c));
 const g=$('bSet');if(g){g.setAttribute('aria-label',t('a_set'));g.title=t('a_set')+' (,)'}
 chipRender()}
const _al5=applyLang;applyLang=function(){_al5.apply(this,arguments);v5Lang()};
bindSettings();v5Lang();
/* v5.1 keys (Q, S) are wired in v51.js through this hook */
let extraKeys=null;
/* ===== v5.4: real reviews (needs the reviews API; empty URL = sample reviews only, as before) ===== */
const REVIEWS_API='';   /* e.g. 'https://reviews.your-domain.com' — see REVIEWS-SETUP.md */
let REAL_REVIEWS=[];
const rvStars=n=>'★'.repeat(n)+'☆'.repeat(5-n);
function realCard(r){const d=new Date(r.ts),ds=isFinite(d)?d.toLocaleDateString(lang==='bn'?'bn-BD':'en-GB',{year:'numeric',month:'short'}):'',nm=r.name||t('rv_anon');
 return `<article class="review-card"><p class="review-card-quote">“${esc(r.text)}”</p><div class="review-person"><span class="review-avatar" aria-hidden="true">${esc([...nm][0]||'•')}</span><span class="review-person-meta"><span class="review-person-name">${esc(nm)}</span><span class="review-person-country"><span role="img" aria-label="${esc(tmFmt('rv_star',{n:r.rating}))}">${rvStars(r.rating)}</span>${ds?' · '+esc(ds):''}</span></span></div><span class="review-sample-tag real">${esc(t('rv_mod'))}</span></article>`}
function rvSync(){const n=document.querySelector('.rv-notice');if(n)n.hidden=REAL_REVIEWS.length>0}
if(REVIEWS_API){
 $('rvWrite').hidden=false;
 fetch(REVIEWS_API+'/v1/reviews',{signal:sig(8000)}).then(r=>r.ok?r.json():null).then(j=>{
  const l=j&&Array.isArray(j.reviews)?j.reviews.filter(r=>r&&Number.isInteger(r.rating)&&r.rating>=1&&r.rating<=5&&typeof r.text==='string'&&r.text).slice(0,60):[];
  REAL_REVIEWS=l.map(r=>({name:String(r.name||'').slice(0,40),rating:r.rating,text:String(r.text).slice(0,400),ts:r.ts}));if(l.length){homeReviewIndex=0;renderHomeReviews()}}).catch(()=>{})}
let rvRating=0;
(function(){const box=$('rvStars');for(let i=1;i<=5;i++){const l=document.createElement('label');l.innerHTML='<input type="radio" name="rvR" value="'+i+'"><span aria-hidden="true">★</span><b class="sr"></b>';box.appendChild(l)}
 box.addEventListener('change',e=>{rvRating=Number(e.target.value);box.querySelectorAll('label').forEach((l,i)=>l.classList.toggle('on',i<rvRating))})})();
function rvLang(){document.querySelectorAll('#rvStars label').forEach((l,i)=>{l.querySelector('.sr').textContent=tmFmt('rv_star',{n:i+1})});const nm=$('rvName');if(nm)nm.placeholder=t('rv_name_ph');rvCount()}
function rvCount(){const n=[...$('rvText').value].length;$('rvCnt').textContent=tmFmt('rv_cnt',{n:n})}
$('rvText').addEventListener('input',rvCount);
$('rvWrite').onclick=()=>{$('rvForm').hidden=false;$('rvDone').hidden=true;$('rvErr').textContent='';dlgOpen($('rvDlg'))};
$('rvForm').addEventListener('submit',async e=>{e.preventDefault();const err=$('rvErr');err.textContent='';
 const text=$('rvText').value.trim();
 if(!rvRating)return err.textContent=t('rv_e_rating');if([...text].length<15)return err.textContent=t('rv_e_short');if(!$('rvOk').checked)return err.textContent=t('rv_e_consent');
 const b=$('rvSend');b.disabled=true;b.textContent=t('rv_sending');
 try{const r=await fetch(REVIEWS_API+'/v1/reviews',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:$('rvName').value.trim(),rating:rvRating,text,lang,consent:true,hp:$('rvHp').value}),signal:sig(12000)});
  if(r.ok){$('rvForm').hidden=true;$('rvDone').hidden=false;$('rvForm').reset();rvRating=0;document.querySelectorAll('#rvStars label').forEach(l=>l.classList.remove('on'));rvCount()}
  else{let c='';try{c=(await r.json()).code}catch(x){}err.textContent=t(({consent:'rv_e_consent',rating:'rv_e_rating',short:'rv_e_short',links:'rv_e_links',rate:'rv_e_rate'})[c]||'rv_e_other')}}
 catch(x){err.textContent=t('rv_e_other')}
 b.disabled=false;b.textContent=t('rv_send')});
const _v5l4=v5Lang;v5Lang=function(){_v5l4();rvLang()};rvLang();
/* ===== merge: "How it works" draggable envelope (any number of steps) ===== */
(function(){
 const wrap=document.querySelector('.flowwrap'),trav=$('flowTrav'),hint=$('flowHint'),flow=$('howFlow');if(!wrap||!trav||!flow)return;
 const lis=[...flow.querySelectorAll('li')],N=lis.length,reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 trav.setAttribute('aria-valuemax',N);
 let p=0,timers=[],dragging=false,moved=false;
 const vert=()=>matchMedia('(max-width:1099px)').matches;
 const pts=()=>lis.map(li=>vert()?{x:li.offsetLeft+21,y:li.offsetTop+21}:{x:li.offsetLeft+21,y:21});
 function place(v,glide){const c=pts();if(!c[0])return;const i=Math.max(0,Math.min(N-2,Math.floor(v))),f=Math.max(0,Math.min(1,v-i));
  const x=c[i].x+(c[i+1].x-c[i].x)*f,y=c[i].y+(c[i+1].y-c[i].y)*f;
  trav.classList.toggle('glide',!!glide&&!reduce());trav.style.transform='translate('+(x-23).toFixed(1)+'px,'+(y-23).toFixed(1)+'px)';p=v;state(v)}
 function state(v){lis.forEach((li,i)=>li.classList.toggle('lit',v>=i-.02));
  const s=Math.round(v)+1;trav.setAttribute('aria-valuenow',s);trav.setAttribute('aria-valuetext',t('flow_a')+' '+s+': '+((lis[s-1].querySelector('h3')||{}).textContent||''))}
 function clear(){timers.forEach(clearTimeout);timers=[]}
 /* follows the step-by-step reveal: step n lands at about n seconds */
 function play(){clear();trav.classList.add('ready');
  if(reduce()){place(N-1,false);hint.classList.add('on');return}
  trav.classList.remove('glide');lis.forEach(l=>l.classList.remove('lit'));place(0,false);trav.style.opacity='0';
  timers.push(setTimeout(()=>{trav.style.opacity='';trav.classList.add('hop')},650));
  for(let i=1;i<N;i++)timers.push(setTimeout(()=>{trav.classList.remove('hop');place(i,true);timers.push(setTimeout(()=>trav.classList.add('hop'),880))},i*1000+650));
  timers.push(setTimeout(()=>hint.classList.add('on'),N*1000+400))}
 /* start whenever the reveal (the existing "play" class) starts */
 let was=flow.classList.contains('play');
 if(was)play();
 new MutationObserver(()=>{const now=flow.classList.contains('play');if(now&&!was)play();if(!now&&was){clear();trav.style.opacity='0'}was=now}).observe(flow,{attributes:true,attributeFilter:['class']});
 function proj(e){const r=wrap.getBoundingClientRect(),c=pts(),v=vert(),pos=v?e.clientY-r.top:e.clientX-r.left,a=v?c[0].y:c[0].x,z=v?c[N-1].y:c[N-1].x;return Math.max(0,Math.min(N-1,(pos-a)/(z-a)*(N-1)))}
 trav.addEventListener('pointerdown',e=>{clear();dragging=true;moved=false;trav.style.opacity='';trav.classList.add('drag');trav.setPointerCapture(e.pointerId);e.preventDefault();hint.classList.add('on')});
 trav.addEventListener('pointermove',e=>{if(!dragging)return;moved=true;place(proj(e),false)});
 const end=()=>{if(!dragging)return;dragging=false;trav.classList.remove('drag');if(!moved){play();return}place(Math.round(p),true);trav.classList.add('hop');setTimeout(()=>trav.classList.remove('hop'),700)};
 trav.addEventListener('pointerup',end);trav.addEventListener('pointercancel',end);
 trav.addEventListener('keydown',e=>{const k=e.key;let n=null;
  if(k==='ArrowRight'||k==='ArrowDown')n=Math.min(N-1,Math.round(p)+1);else if(k==='ArrowLeft'||k==='ArrowUp')n=Math.max(0,Math.round(p)-1);else if(k==='Home')n=0;else if(k==='End')n=N-1;
  if(n!==null){e.preventDefault();clear();trav.style.opacity='';place(n,true);hint.classList.add('on')}else if(k==='Enter'||k===' '){e.preventDefault();play()}});
 addEventListener('resize',()=>{if(!dragging)place(p,false)});
 if(window.ResizeObserver)new ResizeObserver(()=>{if(!dragging)place(p,false)}).observe(wrap);
 window.__flowLang=()=>{state(p);place(p,false)};
})();
const _v5l6=v5Lang;v5Lang=function(){_v5l6();if(window.__flowLang)window.__flowLang()};v5Lang();
/* ===== v5.2: recent addresses (F7) + installable app (F5) ===== */
const RC_MAX=5,recentOn=()=>!!prefs().recent;
function rcGet(){const l=store.get('tm_recent',[]);return Array.isArray(l)?l.filter(e=>e&&e.address&&Number(e.expires)>Date.now()):[]}
function rcSet(l){if(l.length)store.set('tm_recent',l);else try{localStorage.removeItem('tm_recent')}catch(e){}}
function rcPush(s){if(!recentOn()||!s||!s.address)return;rcSet([{...s},...rcGet().filter(e=>e.address!==s.address)].slice(0,RC_MAX));rcBtn()}
function rcRemove(a){if(!recentOn())return;rcSet(rcGet().filter(e=>e.address!==a));rcBtn()}
function rcOthers(){return rcGet().filter(e=>!S||e.address!==S.address)}
function rcBtn(){const b=$('bRecent');if(b)b.hidden=!(recentOn()&&rcOthers().length)}
(function(){const row=document.querySelector('.gen-actions');if(!row)return;const b=document.createElement('button');b.className='btn g ico';b.id='bRecent';b.type='button';b.hidden=true;b.setAttribute('data-ai','rc_btn');b.setAttribute('aria-haspopup','menu');b.setAttribute('aria-expanded','false');
 b.innerHTML='<svg class="i" data-ic="clock" aria-hidden="true"></svg>';row.appendChild(b);icons()})();
const rcm=document.createElement('div');rcm.id='rcMenu';rcm.className='tmpop';rcm.setAttribute('role','menu');rcm.hidden=true;document.body.appendChild(rcm);
const rcItems=()=>[...rcm.querySelectorAll('[role=menuitem]')];
function rcClose(refocus){if(rcm.hidden)return;rcm.hidden=true;$('bRecent').setAttribute('aria-expanded','false');if(refocus)$('bRecent').focus()}
function rcOpen(){const l=rcGet();if(!l.length)return;
 rcm.innerHTML='<p class="mh">'+esc(t('rc_t'))+'</p>'+l.map(e=>{const cur=S&&e.address===S.address,m=Math.max(1,Math.round((Number(e.expires)-Date.now())/60000));
  return '<button type="button" role="menuitem" data-a="'+esc(e.address)+'"'+(cur?' aria-current="true"':'')+'><span class="rca" dir="ltr">'+esc(e.address)+'</span><small>'+(cur?esc(t('rc_cur')):m+' '+esc(t('rc_min')))+'</small></button>'}).join('')
  +'<button type="button" role="menuitem" data-clear class="rcc">'+esc(t('rc_clear'))+'</button>';
 const r=$('bRecent').getBoundingClientRect();rcm.hidden=false;$('bRecent').setAttribute('aria-expanded','true');
 if(innerWidth>600){rcm.style.left=Math.max(8,Math.min(r.left,innerWidth-rcm.offsetWidth-8))+'px';rcm.style.top=(r.bottom+6)+'px';rcm.style.bottom='auto'}else{rcm.style.left='';rcm.style.top='';rcm.style.bottom=''}
 rcItems()[0].focus()}
$('bRecent').onclick=()=>rcm.hidden?rcOpen():rcClose(true);
document.addEventListener('click',e=>{if(!rcm.hidden&&!rcm.contains(e.target)&&!$('bRecent').contains(e.target))rcClose()});
rcm.addEventListener('keydown',e=>{const it=rcItems(),i=it.indexOf(document.activeElement);
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();rcClose(true)}
 else if(e.key==='ArrowDown'){e.preventDefault();it[(i+1)%it.length].focus()}
 else if(e.key==='ArrowUp'){e.preventDefault();it[(i-1+it.length)%it.length].focus()}
 else if(e.key==='Tab')rcClose()});
rcm.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-clear')){rcSet([]);rcClose(false);rcBtn();return}
 const a=b.dataset.a,en=rcGet().find(x=>x.address===a);rcClose(false);
 if(!en){toast(t('rc_gone'),true);rcBtn();return}
 if(S&&S.address===a)return;S=Object.assign({mode:'nz'},en);start()});
tmOn('tm:session-end',()=>{rcClose(false);rcBtn()});
tmOn('tm:session-start',rcBtn);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!rcm.hidden)rcClose(true)},true);
$('pRecent').onchange=e=>{setPref(p=>p.recent=e.target.checked);if(e.target.checked){rcPush(S)}else rcSet([]);rcBtn()};
const _ss2=syncSettings;syncSettings=function(){_ss2();$('pRecent').checked=recentOn();$('rInst').hidden=!instEv};

/* ---------- PWA ---------- */
let instEv=null,startsThisSession=0,instCard=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;if($('setDlg').open)syncSettings();maybeCard()});
addEventListener('appinstalled',()=>{instEv=null;hideCard();$('rInst').hidden=true;toast(t('ins_done'))});
async function doInstall(){if(!instEv)return;const e=instEv;instEv=null;hideCard();$('rInst').hidden=true;try{e.prompt();await e.userChoice}catch(x){}}
$('bInst').onclick=doInstall;
function hideCard(){if(instCard){instCard.remove();instCard=null}}
function maybeCard(){if(instCard||!instEv||standalone()||startsThisSession<2)return;
 const d=Number(prefs().installDismissed)||0;if(d&&Date.now()-d<30*864e5)return;
 instCard=document.createElement('div');instCard.className='icard';instCard.setAttribute('role','region');instCard.setAttribute('aria-label',t('ins_t'));
 instCard.innerHTML='<div><b>'+esc(t('ins_t'))+'</b><small>'+esc(t('ins_c_d'))+'</small></div><div class="btns"><button type="button" class="btn w" data-x="go">'+esc(t('ins_b'))+'</button><button type="button" class="btn s" data-x="no">'+esc(t('ins_later'))+'</button></div>';
 instCard.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='go')doInstall();else{setPref(p=>p.installDismissed=Date.now());hideCard()}};
 document.body.appendChild(instCard)}
tmOn('tm:session-start',()=>{startsThisSession++;maybeCard()});
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
 navigator.serviceWorker.register('/sw.js').then(reg=>{reg.addEventListener('updatefound',()=>{const w=reg.installing;if(!w)return;w.addEventListener('statechange',()=>{
  if(w.state==='installed'&&navigator.serviceWorker.controller){const x=document.createElement('div');x.className='t';x.innerHTML='<span></span><button type="button" class="btn s" style="margin-left:8px;padding:4px 10px"></button>';
   x.firstChild.textContent=t('upd_t');x.lastChild.textContent=t('upd_b');x.lastChild.onclick=()=>location.reload();$('toasts').appendChild(x)}})})}).catch(()=>{})}
/* ===== v5.1: QR/share (F3), save/print (F6), reading settings (F8) ===== */
const RS={s:.875,m:1,l:1.125};
function readerFs(){return Math.round(16*(RS[prefs().textSize]||1))}
function applyReading(){const p=prefs(),r=document.documentElement;r.dataset.ts=p.textSize;r.dataset.dn=p.density;
 try{const f=document.querySelector('#rb iframe');if(f&&f.contentDocument&&f.contentDocument.body)f.contentDocument.body.style.fontSize=readerFs()+'px'}catch(e){}}
tmOn('tm:prefs',applyReading);applyReading();
const _ss=syncSettings;syncSettings=function(){_ss();const p=prefs();
 document.querySelectorAll('input[name=pTs]').forEach(r=>r.checked=r.value===p.textSize);
 document.querySelectorAll('input[name=pDn]').forEach(r=>r.checked=r.value===p.density)};
document.querySelectorAll('input[name=pTs]').forEach(r=>r.onchange=()=>setPref(p=>p.textSize=r.value));
document.querySelectorAll('input[name=pDn]').forEach(r=>r.onchange=()=>setPref(p=>p.density=r.value));

/* ---------- QR ---------- */
const canShare=typeof navigator.share==='function';
function qrSvg(text){let g;try{g=TMQR(text)}catch(e){return''}if(!g||!g.length)return'';const n=g.length,q=4,sz=n+q*2;let d='';
 for(let r=0;r<n;r++){let c=0;while(c<n){if(g[r][c]){let e=c;while(e<n&&g[r][e])e++;d+='M'+(c+q)+' '+(r+q)+'h'+(e-c)+'v1h-'+(e-c)+'z';c=e}else c++}}
 return '<svg viewBox="0 0 '+sz+' '+sz+'" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="'+esc(tmFmt('qr_alt',{a:g&&S?S.address:''}))+'"><rect width="'+sz+'" height="'+sz+'" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>'}
let qrTimer=null,qrOpener=null;
function qrLeft(){return S?Number(S.expires)-Date.now():-1}
function qrRender(){const live=S&&qrLeft()>0;
 $('qrCopy').disabled=!live;$('qrShare').disabled=!live;
 if(!live){$('qrBox').innerHTML='';$('qrBox').classList.add('off');$('qrA').textContent='';$('qrE').textContent=t('qr_exp');return}
 $('qrBox').classList.remove('off');if($('qrBox').dataset.a!==S.address){{const sv=qrSvg(S.address);$('qrBox').innerHTML=sv||('<p class="hint" role="alert">'+esc(t('qr_fail'))+'</p>')}$('qrBox').dataset.a=S.address}
 $('qrA').textContent=S.address;$('qrE').textContent=t('exp')+' '+fmtMs(qrLeft())}
function openQr(from){if(!S){toast(t('nocopy'));return}qrOpener=from||document.activeElement;$('qrBox').dataset.a='';qrRender();dlgOpen($('qrDlg'));clearInterval(qrTimer);qrTimer=setInterval(qrRender,1000)}
$('qrDlg').addEventListener('close',()=>{clearInterval(qrTimer);if(qrOpener&&qrOpener.focus)try{qrOpener.focus()}catch(e){}});
tmOn('tm:session-end',()=>{if($('qrDlg').open)qrRender()});
$('qrCopy').onclick=()=>{if(S)copy(S.address,t('copied'))};
$('qrShare').onclick=async()=>{if(!S)return;try{await navigator.share({text:S.address})}catch(e){if(e&&e.name!=='AbortError')copy(S.address,t('copied'))}};
if(canShare)$('qrShare').hidden=false;
(function(){const row=document.querySelector('.gen-actions');if(!row)return;
 const mk=(id,ic,key)=>{const b=document.createElement('button');b.className='btn g ico';b.id=id;b.type='button';b.setAttribute('data-ai',key);b.innerHTML='<svg class="i" data-ic="'+ic+'" aria-hidden="true"></svg>';row.appendChild(b);return b};
 mk('bQr','qr','qr_show').onclick=e=>openQr(e.currentTarget);
 if(canShare)mk('bShare','share','qr_share_a').onclick=async()=>{if(!S){toast(t('nocopy'));return}try{await navigator.share({text:S.address})}catch(e){if(e&&e.name!=='AbortError')copy(S.address,t('copied'))}};
 icons()})();

/* ---------- save / print ---------- */
(function(){const ra=document.querySelector('.rh .ra');if(!ra)return;const b=document.createElement('button');b.className='btn s';b.id='bSave';b.type='button';b.setAttribute('aria-haspopup','menu');b.setAttribute('aria-expanded','false');b.setAttribute('data-ai','sv_t');
 b.innerHTML='<svg class="i" data-ic="download" aria-hidden="true"></svg>';ra.insertBefore(b,ra.firstChild);icons()})();
const menu=$('svMenu');
function menuItems(){return[...menu.querySelectorAll('[role=menuitem]')]}
function closeMenu(refocus){if(menu.hidden)return;menu.hidden=true;$('bSave').setAttribute('aria-expanded','false');if(refocus)$('bSave').focus()}
function openMenu(){const rb=$('rb');if(!cur||!cur.id){return}
 if(!rb._plain&&!rb._clean){toast(t('sv_wait'));return}
 const r=$('bSave').getBoundingClientRect();menu.hidden=false;$('bSave').setAttribute('aria-expanded','true');
 if(innerWidth>600){menu.style.left=Math.max(8,Math.min(r.right-menu.offsetWidth,innerWidth-menu.offsetWidth-8))+'px';menu.style.top=(r.bottom+6)+'px';menu.style.bottom='auto'}
 else{menu.style.left='';menu.style.top='';menu.style.bottom=''}
 menuItems()[0].focus()}
$('bSave').onclick=()=>menu.hidden?openMenu():closeMenu(true);
document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!$('bSave').contains(e.target))closeMenu()});
menu.addEventListener('keydown',e=>{const it=menuItems(),i=it.indexOf(document.activeElement);
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeMenu(true)}
 else if(e.key==='ArrowDown'){e.preventDefault();it[(i+1)%it.length].focus()}
 else if(e.key==='ArrowUp'){e.preventDefault();it[(i-1+it.length)%it.length].focus()}
 else if(e.key==='Tab')closeMenu()});
const slug=s=>String(s||'').normalize('NFKD').replace(/[^\x00-\x7F]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40)||'message';
const ymd=ts=>{const d=new Date(ts||Date.now());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function hdr(m){return{from:(m.name?m.name+' <'+m.from+'>':m.from||''),to:S?S.address:'',date:new Date(m.ts).toLocaleString(),sub:m.subject||t('nosub')}}
function toTxt(m){const h=hdr(m);return t('sv_hdr_from')+': '+h.from+'\n'+t('sv_hdr_to')+': '+h.to+'\n'+t('sv_hdr_date')+': '+h.date+'\n'+t('sv_hdr_sub')+': '+h.sub+'\n\n'+($('rb')._plain||'')+'\n'}
function toHtml(m){const h=hdr(m),rb=$('rb'),body=rb._clean?rb._clean:'<pre>'+esc(rb._plain||'')+'</pre>';
 return '<!doctype html><html lang="'+(document.documentElement.lang||'en')+'"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+MAIL_CSP(false)+'"><meta name="referrer" content="no-referrer"><base target="_blank"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(h.sub)+'</title>'
 +'<style>body{font-family:system-ui,sans-serif;word-break:break-word;margin:0;color:#111}.tm-h{border-bottom:2px solid #2049CF;padding:14px 18px;background:#f4f6ff;font-size:14px;line-height:1.6}.tm-h b{display:inline-block;min-width:64px}.tm-b{padding:14px 18px}img{max-width:100%;height:auto}pre{white-space:pre-wrap;font:inherit}.tm-f{padding:10px 18px;color:#555;font-size:12px;border-top:1px solid #ddd}'
 +'@media print{@page{margin:15mm}body{font-size:12pt;color:#000}.tm-h{background:none;break-inside:avoid}a{overflow-wrap:anywhere}}</style></head><body>'
 +'<div class="tm-h"><div><b>'+esc(t('sv_hdr_from'))+'</b>'+esc(h.from)+'</div><div><b>'+esc(t('sv_hdr_to'))+'</b>'+esc(h.to)+'</div><div><b>'+esc(t('sv_hdr_date'))+'</b>'+esc(h.date)+'</div><div><b>'+esc(t('sv_hdr_sub'))+'</b>'+esc(h.sub)+'</div></div>'
 +'<div class="tm-b">'+body+'</div><div class="tm-f">'+esc(tmFmt('sv_foot',{d:new Date().toLocaleDateString()}))+'</div></body></html>'}
function download(name,type,data){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([data],{type}));a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}
function doPrint(html){const f=document.createElement('iframe');f.setAttribute('sandbox','allow-modals allow-same-origin');f.setAttribute('aria-hidden','true');f.className='prn';f.srcdoc=html;
 let gone=false;const rm=()=>{if(!gone){gone=true;f.remove()}};
 f.onload=()=>{try{f.contentWindow.addEventListener('afterprint',rm);f.contentWindow.focus();f.contentWindow.print()}catch(e){toast(t('sv_blocked'));rm()}};
 document.body.appendChild(f);setTimeout(rm,60000)}
menu.addEventListener('click',e=>{const b=e.target.closest('[data-sv]');if(!b||!cur)return;const k=b.dataset.sv,m=cur;closeMenu(true);
 const base='tachimail-'+ymd(m.ts)+'-'+slug(m.subject);
 if(k==='txt'){download(base+'.txt','text/plain;charset=utf-8',toTxt(m));toast(t('sv_done'))}
 else if(k==='html'){download(base+'.html','text/html;charset=utf-8',toHtml(m));toast(t('sv_done'))}
 else doPrint(toHtml(m))});
tmOn('tm:session-end',()=>closeMenu());
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){closeMenu(true)}},true);

extraKeys=e=>{if(e.shiftKey)return false;
 if(e.code==='KeyQ'){openQr(null);return true}
 if(e.code==='KeyS'&&vis($('bSave'))&&$('rd').style.display!=='none'){$('bSave').focus();$('bSave').click();return true}
 return false};
/* title tooltips for the new buttons */
const _v5l=v5Lang;v5Lang=function(){_v5l();const q=$('bQr');if(q)q.title=t('qr_show')+' (Q)';const s=$('bSave');if(s)s.title=t('sv_t')+' (S)';const sh=$('bShare');if(sh)sh.title=t('qr_share_a');if($('qrDlg').open)qrRender()};
v5Lang();
/* boot */
/* ===== TachiMail user-centric expansion (Phase 1 fixes + Phases 2-4) ===== */
(function(){
'use strict';
const TM_VERSION='4.0';
const addT=(k,en,bn)=>{L.en[k]=en;L.bn[k]=bn};
const g=o=>o[lang]||o.en;
const PROV={nz:'NenzMail',tm:'mail.tm',gm:'GuerrillaMail'};
const SUPPORT_MAIL='tachimail10@gmail.com';

/* ---------- strings ---------- */
addT('n_dash','Privacy Dashboard','প্রাইভেসি ড্যাশবোর্ড');
addT('n_otp','OTP Center','OTP সেন্টার');
addT('n_help','Troubleshooting','সমস্যা সমাধান');
addT('n_new',"What's New",'নতুন কী');
addT('n_fb','Feedback','মতামত');
addT('x_dash_lead','See what TachiMail keeps on this device, what the mail provider controls, and clear local data safely.','এই ডিভাইসে TachiMail কী রাখে, মেইল প্রোভাইডার কী নিয়ন্ত্রণ করে — তা দেখুন এবং লোকাল ডেটা নিরাপদে মুছুন।');
addT('x_otp_lead','Verification codes found in the messages of your current inbox.','আপনার বর্তমান ইনবক্সের মেসেজে পাওয়া ভেরিফিকেশন কোড।');
addT('x_help_lead','Answer a few questions to find a fix. Nothing here is sent anywhere.','কয়েকটি প্রশ্নের উত্তর দিয়ে সমাধান খুঁজুন। এখানের কিছুই কোথাও পাঠানো হয় না।');
addT('x_new_lead','Real changes to TachiMail, newest first.','TachiMail-এ আসল পরিবর্তনগুলো, নতুনটি আগে।');
addT('x_fb_lead','Tell us about a bug, an idea or anything else. This opens a draft in your email app.','বাগ, আইডিয়া বা অন্য কিছু জানান। এটি আপনার ইমেইল অ্যাপে একটি ড্রাফট খুলবে।');
/* search + tour */
addT('x_clear','Clear search','সার্চ মুছুন');
addT('x_cnt','Showing {n} of {m} messages','{m}টির মধ্যে {n}টি মেসেজ দেখাচ্ছে');
addT('no_match_d','Try a different word, or change the filter.','অন্য শব্দ দিয়ে চেষ্টা করুন, অথবা ফিল্টার বদলান।');
addT('x_unread','Unread','অপঠিত');
addT('x_step','Step {n} of {m}','ধাপ {n} / {m}');
addT('x_skip','Skip','বাদ দিন');
addT('x_next','Next','পরের ধাপ');
addT('x_back','Back','আগের ধাপ');
addT('x_done','Done','শেষ');
addT('x_onb_g','Read the full guide','সম্পূর্ণ গাইড পড়ুন');
const CAV_EN='Some websites reject temporary email, and a temporary inbox is not for banking or any account you need to keep.';
const CAV_BN='কিছু ওয়েবসাইট অস্থায়ী ইমেইল গ্রহণ করে না। ব্যাংকিং বা যে অ্যাকাউন্ট ধরে রাখতে চান, তার জন্য অস্থায়ী ইনবক্স নয়।';
L.en.x_onb=[['Copy your address','Press Copy to copy your temporary address. It is ready as soon as the page loads.',''],['Use it on a website','Paste the address into the sign-up form and submit it.',CAV_EN],['Wait for the message','TachiMail checks for new mail automatically. You can also press Refresh.',''],['Open it and copy the code','Open the message, then copy the code or open the link. This inbox expires in about an hour.',CAV_EN]];
L.bn.x_onb=[['ঠিকানা কপি করুন','Copy চাপুন। আপনার অস্থায়ী ঠিকানা পেজ খোলার সাথে সাথেই তৈরি থাকে।',''],['কোনো সাইটে ব্যবহার করুন','সাইন-আপ ফর্মে ঠিকানাটি পেস্ট করে সাবমিট করুন।',CAV_BN],['মেসেজের জন্য অপেক্ষা করুন','TachiMail নিজে থেকেই নতুন মেইল দেখে। চাইলে Refresh চাপতে পারেন।',''],['খুলুন ও কোড কপি করুন','মেসেজটি খুলে কোড কপি করুন বা লিংকে যান। এই ইনবক্সের মেয়াদ প্রায় এক ঘণ্টা।',CAV_BN]];
addT('x_tour_btn','Show quick tour','কুইক ট্যুর দেখুন');
addT('x_dash_btn','Privacy dashboard','প্রাইভেসি ড্যাশবোর্ড');
addT('x_al_note','Alerts work only while a TachiMail tab is open in your browser. TachiMail has no server that can notify you after you close it. By default the alert never shows your code.','অ্যালার্ট শুধু তখনই কাজ করে যখন ব্রাউজারে TachiMail-এর একটি ট্যাব খোলা থাকে। বন্ধ করার পর নোটিফাই করার মতো কোনো সার্ভার নেই। ডিফল্টে অ্যালার্টে আপনার কোড দেখানো হয় না।');
addT('set_wipe','Clear local TachiMail data','TachiMail-এর লোকাল ডেটা মুছুন');
/* reader safety */
addT('x_susp_t','Be careful with this email','এই ইমেইলের ব্যাপারে সতর্ক থাকুন');
addT('x_susp_why','Why am I seeing this?','এটি কেন দেখছি?');
addT('x_susp_brand','The sender name mentions {b}, but the sending address ({d}) does not look like {c}.','প্রেরকের নামে {b} লেখা আছে, কিন্তু ঠিকানাটি ({d}) {c}-এর মতো দেখাচ্ছে না।');
addT('x_susp_nameaddr','The sender name contains a different email address from the real sending address.','প্রেরকের নামে এমন একটি ইমেইল ঠিকানা আছে যা আসল প্রেরকের ঠিকানার সাথে মেলে না।');
addT('x_susp_links','{n} link(s) look unusual: {w}.','{n}টি লিংক অস্বাভাবিক দেখাচ্ছে: {w}।');
addT('x_susp_blocked','{n} link(s) with an unsafe or unsupported address type were turned off.','{n}টি লিংক অনিরাপদ বা অসমর্থিত ঠিকানার ধরনের কারণে বন্ধ করে দেওয়া হয়েছে।');
addT('x_susp_expl','TachiMail runs simple checks on this device: the sender name against the sending address, where links really go, and link address types. These checks can be wrong. A warning is not proof of fraud, and no warning is not proof of safety. TachiMail does not contact the sender or use any block list. If unsure, do not enter a password or payment details; open the website by typing its address yourself.','TachiMail এই ডিভাইসেই কয়েকটি সহজ পরীক্ষা চালায়: প্রেরকের নাম বনাম আসল ঠিকানা, লিংক আসলে কোথায় যায়, এবং লিংকের ঠিকানার ধরন। এই পরীক্ষা ভুল হতে পারে। সতর্কতা মানেই প্রতারণা নয়, আবার সতর্কতা না থাকা মানেই নিরাপদ নয়। TachiMail প্রেরকের সাথে যোগাযোগ করে না বা কোনো ব্লক-লিস্ট ব্যবহার করে না। নিশ্চিত না হলে পাসওয়ার্ড বা পেমেন্টের তথ্য দেবেন না; নিজে ঠিকানা টাইপ করে ওয়েবসাইট খুলুন।');
/* QR */
addT('qr_fail','The QR code could not be created. Use the Copy button to copy the address instead.','QR কোড তৈরি করা যায়নি। এর বদলে Copy বাটনে ঠিকানা কপি করুন।');
/* dashboard */
const D={
 sess:['Current session','বর্তমান সেশন'],none:['No inbox right now','এখন কোনো ইনবক্স নেই'],active:['Active','সক্রিয়'],expired:['Expired','মেয়াদ শেষ'],
 addr:['Address','ঠিকানা'],prov:['Mail provider','মেইল প্রোভাইডার'],left:['Time left on TachiMail timer','TachiMail টাইমারে বাকি সময়'],msgs:['Messages in inbox','ইনবক্সে মেসেজ'],
 where:['Where your data lives','আপনার ডেটা কোথায় থাকে'],
 w1:['TachiMail timer (this page)','TachiMail টাইমার (এই পেজ)'],w1d:['Counts down in this page and hides an expired inbox. It does not delete anything at the provider.','এই পেজে সময় গোনে এবং মেয়াদ শেষ ইনবক্স লুকিয়ে দেয়। প্রোভাইডারের কিছুই মোছে না।'],
 w2:['Browser storage (this device)','ব্রাউজার স্টোরেজ (এই ডিভাইস)'],
 w3:['Provider retention','প্রোভাইডারে সংরক্ষণ'],w3d:['Messages are held by the mail provider. How long they keep them is their decision; TachiMail cannot see or change it.','মেসেজ মেইল প্রোভাইডারের কাছে থাকে। কতক্ষণ রাখবে তা তাদের সিদ্ধান্ত; TachiMail তা দেখতে বা বদলাতে পারে না।'],
 w4:['Provider deletion','প্রোভাইডারে মুছে ফেলা'],w4nz:['The Delete inbox button asks NenzMail to delete this inbox. It can fail, for example when you are offline.','Delete বাটন NenzMail-কে এই ইনবক্স মুছতে অনুরোধ করে। অফলাইনের মতো কারণে এটি ব্যর্থ হতে পারে।'],w4o:['For this provider, Delete removes the inbox from this browser only. The provider applies its own expiry.','এই প্রোভাইডারে Delete শুধু এই ব্রাউজার থেকে ইনবক্স সরায়। প্রোভাইডার নিজের নিয়মে মেয়াদ শেষ করে।'],w4n:['Depends on the provider. TachiMail only asks NenzMail to delete; for the other providers it removes the inbox from this browser only.','প্রোভাইডারের উপর নির্ভর করে। TachiMail শুধু NenzMail-কে মুছতে অনুরোধ করে; অন্য প্রোভাইডারে শুধু এই ব্রাউজার থেকে সরায়।'],
 notif:['Browser notifications','ব্রাউজার নোটিফিকেশন'],perm:['Browser permission','ব্রাউজারের অনুমতি'],setting:['TachiMail setting','TachiMail সেটিং'],on:['On','চালু'],off:['Off','বন্ধ'],
 granted:['Allowed','অনুমোদিত'],denied:['Blocked','ব্লক করা'],def:['Not asked yet','এখনো জিজ্ঞাসা করা হয়নি'],unsup:['Not supported','সমর্থিত নয়'],
 notifd:['Alerts only work while a TachiMail tab is open.','অ্যালার্ট শুধু তখনই কাজ করে যখন TachiMail-এর ট্যাব খোলা থাকে।'],
 store:['Stored on this device','এই ডিভাইসে সংরক্ষিত'],items:['Items','আইটেম'],size:['Approx. size','আনুমানিক আকার'],unavail:['Browser storage is blocked or unavailable. TachiMail still works, but cannot remember anything.','ব্রাউজার স্টোরেজ ব্লক বা অনুপলব্ধ। TachiMail কাজ করবে, কিন্তু কিছু মনে রাখতে পারবে না।'],
 k_tm_session:['Current inbox (address and expiry)','বর্তমান ইনবক্স (ঠিকানা ও মেয়াদ)'],k_tm_prefs:['Your preferences','আপনার পছন্দ'],k_tm_mask:['Hide-codes setting','কোড লুকানোর সেটিং'],k_tm_lang:['Language','ভাষা'],k_tm_dark:['Theme','থিম'],k_tm_recent:['Recently used inboxes','সাম্প্রতিক ইনবক্স'],k_tm_onboard_dismissed:['Quick tour dismissed','কুইক ট্যুর বাদ দেওয়া হয়েছে'],k_read:['Read markers (which messages you opened)','পঠিত চিহ্ন (কোন মেসেজ খুলেছেন)'],
 sess_only:['Splash screen shown (this tab only)','স্প্ল্যাশ স্ক্রিন দেখানো হয়েছে (শুধু এই ট্যাব)'],
 act:['Actions','অ্যাকশন'],clr:['Clear local data…','লোকাল ডেটা মুছুন…'],del:['Delete current inbox','বর্তমান ইনবক্স মুছুন'],pol:['Privacy Policy','প্রাইভেসি পলিসি'],ter:['Terms','শর্তাবলী'],
 note:['Clearing local data does not delete messages or addresses at the mail provider.','লোকাল ডেটা মুছলে মেইল প্রোভাইডারের কাছে থাকা মেসেজ বা ঠিকানা মোছে না।'],
 mins:['min','মিনিট'],unk:['unknown','অজানা'],
 pstat:['Provider status','প্রোভাইডার স্ট্যাটাস'],pchk:['Check now','এখন যাচাই করুন'],pnone:['Cannot be checked without an active inbox','সক্রিয় ইনবক্স ছাড়া যাচাই করা যায় না'],pnot:['Not checked yet','এখনো যাচাই করা হয়নি'],pbusy:['Checking…','যাচাই হচ্ছে…'],pat:['checked at {t}','যাচাইয়ের সময় {t}'],pnote:['Shown as working only after a real check of the provider.','প্রোভাইডার সত্যিই যাচাই করার পরই কাজ করছে বলে দেখানো হয়।']
};
const dd=k=>g({en:D[k][0],bn:D[k][1]});
let provChk=null;
/* clear dialog */
addT('x_clr_t','Clear local TachiMail data','TachiMail-এর লোকাল ডেটা মুছুন');
addT('x_clr_will','This will remove from this browser:','এই ব্রাউজার থেকে যা মুছে যাবে:');
addT('x_clr_wont','This will NOT remove:','যা মুছবে না:');
addT('x_clr_wont1','Messages or addresses stored by the mail provider (use "Delete inbox" for NenzMail).','মেইল প্রোভাইডারের কাছে থাকা মেসেজ বা ঠিকানা (NenzMail-এর জন্য "Delete inbox" ব্যবহার করুন)।');
addT('x_clr_wont2','Anything from other websites, your browser history, or cookies.','অন্য ওয়েবসাইটের ডেটা, ব্রাউজার হিস্টরি বা কুকি।');
addT('x_clr_splash','Intro splash flag (this tab only)','ইন্ট্রো স্প্ল্যাশ ফ্ল্যাগ (শুধু এই ট্যাব)');
addT('x_clr_closed','The inbox shown on this page will be closed here. It is not deleted at the mail provider.','এই পেজে দেখানো ইনবক্স এখানে বন্ধ হবে। মেইল প্রোভাইডারের কাছ থেকে তা মোছা হবে না।');
addT('x_clr_kept','Kept (not removed):','থাকবে (মোছা হবে না):');
addT('x_clr_spnote','This also clears the TachiMail intro flag "tm_splash" from this tab’s sessionStorage, so the intro may play again. No other sessionStorage entries and no other website data are touched.','এটি এই ট্যাবের sessionStorage থেকে TachiMail-এর ইন্ট্রো ফ্ল্যাগ "tm_splash"-ও মুছবে, তাই ইন্ট্রো আবার চলতে পারে। অন্য কোনো sessionStorage এন্ট্রি বা অন্য ওয়েবসাইটের ডেটা ছোঁয়া হবে না।');
addT('x_clr_keep','Keep my language and theme','আমার ভাষা ও থিম রাখুন');
addT('x_clr_go','Clear data','ডেটা মুছুন');
addT('x_clr_cancel','Cancel','বাতিল');
addT('x_clr_none','Nothing from TachiMail is stored in this browser.','এই ব্রাউজারে TachiMail-এর কিছু সংরক্ষিত নেই।');
addT('x_clr_ok','Local data cleared ({n} items).','লোকাল ডেটা মুছে গেছে ({n}টি আইটেম)।');
addT('x_clr_part','Some items could not be removed ({n}). Your browser may be blocking storage.','কিছু আইটেম মোছা যায়নি ({n}টি)। আপনার ব্রাউজার স্টোরেজ ব্লক করে থাকতে পারে।');
addT('x_clr_blocked','Browser storage is not available, so there was nothing to clear here.','ব্রাউজার স্টোরেজ পাওয়া যাচ্ছে না, তাই এখানে মোছার কিছু ছিল না।');
/* OTP center */
addT('x_otp_empty_t','No codes yet','এখনো কোনো কোড নেই');
addT('x_otp_empty_d','When a message with a verification code arrives, it appears here. Codes live only in the current inbox and disappear when it ends.','ভেরিফিকেশন কোডসহ মেসেজ এলে এখানে দেখাবে। কোড শুধু বর্তমান ইনবক্সে থাকে এবং ইনবক্স শেষ হলে চলে যায়।');
addT('x_otp_view','View email','ইমেইল দেখুন');
addT('x_otp_pending','Still checking {n} message(s)…','{n}টি মেসেজ এখনো যাচাই হচ্ছে…');
addT('x_otp_note','Detection can miss unusual formats and codes inside images. Always check the original email.','অস্বাভাবিক ফরম্যাট বা ছবির ভেতরের কোড ধরা নাও পড়তে পারে। সবসময় মূল ইমেইলটি দেখে নিন।');
addT('x_otp_hidden','Codes are hidden. Turn this off in Settings to show them.','কোড লুকানো আছে। দেখাতে সেটিংসে এটি বন্ধ করুন।');
/* help */
addT('x_hs_restart','Start over','আবার শুরু');
addT('x_hs_diag','Copy diagnostics','ডায়াগনস্টিকস কপি');
addT('x_hs_diag_n','Diagnostics contain no message text, no codes and no full address. Check them before sharing.','ডায়াগনস্টিকসে মেসেজের লেখা, কোড বা পূর্ণ ঠিকানা নেই। শেয়ারের আগে দেখে নিন।');
addT('x_hs_diag_ok','Diagnostics copied.','ডায়াগনস্টিকস কপি হয়েছে।');
addT('x_hs_tour','Show quick tour','কুইক ট্যুর দেখুন');
addT('x_hs_status','Open Status page','স্ট্যাটাস পেজ খুলুন');
addT('x_hs_fb','Send feedback','মতামত পাঠান');
/* feedback */
addT('x_fb_type','Type','ধরন');addT('x_fb_bug','Bug report','বাগ রিপোর্ট');addT('x_fb_feature','Feature request','ফিচারের অনুরোধ');addT('x_fb_general','General feedback','সাধারণ মতামত');
addT('x_fb_msg','Your message','আপনার বার্তা');
addT('x_fb_diag','Add diagnostics (no message text, codes or full address)','ডায়াগনস্টিকস যোগ করুন (মেসেজের লেখা, কোড বা পূর্ণ ঠিকানা নেই)');
addT('x_fb_copy','Copy','কপি');addT('x_fb_mail','Open email draft','ইমেইল ড্রাফট খুলুন');
addT('x_fb_short','Please write at least 10 characters.','অনুগ্রহ করে অন্তত ১০টি অক্ষর লিখুন।');
addT('x_fb_long','Please keep it under 1500 characters.','অনুগ্রহ করে ১৫০০ অক্ষরের মধ্যে রাখুন।');
addT('x_fb_copied','Feedback copied.','মতামত কপি হয়েছে।');
addT('x_fb_opened','Your email app should open with a draft. Nothing is sent until you send it there. If nothing opened, use Copy and email it to {m}.','আপনার ইমেইল অ্যাপে একটি ড্রাফট খোলার কথা। সেখান থেকে না পাঠানো পর্যন্ত কিছু যায় না। কিছু না খুললে Copy করে {m}-এ ইমেইল করুন।');
addT('x_fb_toolong','This is too long for an email link. Use Copy and paste it into an email to {m}.','ইমেইল লিংকের জন্য এটি খুব বড়। Copy করে {m}-এ ইমেইলে পেস্ট করুন।');
addT('x_fb_note','Feedback is not stored on a TachiMail server. It only goes where you send it.','মতামত কোনো TachiMail সার্ভারে জমা থাকে না। আপনি যেখানে পাঠান সেখানেই যায়।');
addT('x_fb_count','{n}/1500','{n}/১৫০০');
/* new */
addT('x_new_cur','Current','বর্তমান');

/* ---------- storage ownership ---------- */
const OWN_FIXED=['tm_lang','tm_dark','tm_session','tm_prefs','tm_recent','tm_mask','tm_onboard_dismissed'];
const isOwn=k=>OWN_FIXED.indexOf(k)>=0||/^tm_read_/.test(k);
function ownKeys(){const a=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&isOwn(k))a.push(k)}}catch(e){return null}return a}
function bytes(keys){let n=0;try{keys.forEach(k=>{n+=k.length+(localStorage.getItem(k)||'').length})}catch(e){}return n*2}
const fmtB=n=>n<1024?n+' B':(n/1024).toFixed(1)+' KB';
const permNow=()=>('Notification' in window)?Notification.permission:'unsupported';
const sessState=()=>S&&Number(S.expires)>Date.now()?'active':(expiredState?'expired':'none');

/* ---------- Phase 1 fixes: search clear/count, tour ---------- */
function afterRender(){
 const si=$('inboxSearch'),sc=$('sClear'),cnt=$('sCount');if(!si)return;
 if(sc)sc.hidden=!si.value;
 const filtering=!!si.value.trim()||INBOX_FILTER!=='all';
 if(cnt){const n=document.querySelectorAll('#list li').length;cnt.textContent=(filtering&&msgs.length?tmFmt('x_cnt',{n,m:msgs.length}):'')+(window.tmSearchNote?(filtering&&msgs.length?' · ':'')+window.tmSearchNote:'')}
 const e=$('empty');if(e&&e.classList.contains('filtered')){const s=e.querySelector('span');if(s)s.textContent=t('no_match_d')}
 if($('p-otp')&&$('p-otp').classList.contains('on'))renderOtp();
}
const _render=render;render=function(){_render();afterRender()};
$('sClear').addEventListener('click',()=>{const si=$('inboxSearch');si.value='';searchRun++;render();si.focus()});
$('inboxSearch').addEventListener('input',()=>{$('sClear').hidden=!$('inboxSearch').value});
$('inboxSearch').addEventListener('keydown',e=>{if(e.key==='Escape'&&e.target.value){e.preventDefault();$('sClear').click()}});
tmOn('tm:session-end',()=>{bodyIndex.clear();searchRun++;});

let tourIdx=0;
function tourRender(){const o=t('x_onb'),s=o[tourIdx],n=o.length;
 $('onbStep').textContent=tmFmt('x_step',{n:tourIdx+1,m:n});$('onbT').textContent=s[0];$('onbP').textContent=s[1];
 const c=$('onbC');c.textContent=s[2];c.hidden=!s[2];
 $('onbBack').hidden=tourIdx===0;$('onbNext').textContent=t(tourIdx===n-1?'x_done':'x_next');
 $('onbDismiss').textContent=t('x_skip');$('onbBack').textContent=t('x_back');$('onbG').textContent=t('x_onb_g');
 $('onbDots').innerHTML=o.map((_,i)=>'<i class="'+(i===tourIdx?'on':'')+'"></i>').join('')}
function tourClose(){store.set('tm_onboard_dismissed',true);$('tmOnboard').hidden=true;const b=$('bCopy');if(b&&b.focus)try{b.focus()}catch(e){}}
$('onbDismiss').onclick=tourClose;
$('onbNext').onclick=()=>{const n=t('x_onb').length;if(tourIdx>=n-1){tourClose();return}tourIdx++;tourRender();$('onbNext').focus()};
$('onbBack').onclick=()=>{if(tourIdx>0){tourIdx--;tourRender();$('onbBack').hidden?$('onbNext').focus():$('onbBack').focus()}};
function tourOpen(){tourIdx=0;tourRender();$('tmOnboard').hidden=false;const go=()=>{try{$('tmOnboard').scrollIntoView({block:'center'});$('onbNext').focus()}catch(e){}};if(location.hash&&location.hash!=='#/home'&&location.hash!=='#/'){location.hash='#/home';setTimeout(go,120)}else go()}
if(!store.get('tm_onboard_dismissed',false))$('tmOnboard').hidden=false;
document.addEventListener('click',e=>{const b=e.target.closest('[data-tour]');if(b){e.preventDefault();const d=$('setDlg');if(d&&d.open)d.close();tourOpen()}});

/* ---------- pages ---------- */
const XP=['dash','otp','help','new','fb'];
const PGID={dash:'dashboard',otp:'otp',help:'help',new:'new',fb:'feedback'};
function mkPage(k){const id='p-'+PGID[k];let s=document.getElementById(id);if(s)return s;
 s=document.createElement('section');s.className='page xp';s.id=id;
 s.innerHTML='<div class="ph1"><div class="wrap"><h1></h1><p class="lead"></p></div></div><div class="wrap body"></div>';
 document.querySelector('main').appendChild(s);return s}
XP.forEach(mkPage);
const pg=k=>document.getElementById('p-'+PGID[k]);
function head(k,leadKey){const s=pg(k);s.querySelector('h1').textContent=t('n_'+k);s.querySelector('.lead').textContent=t(leadKey);return s.querySelector('.body')}

/* --- privacy dashboard --- */
function permLabel(p){return dd(p==='granted'?'granted':p==='denied'?'denied':p==='default'?'def':'unsup')}
function renderDash(){const b=head('dash','x_dash_lead');const st=sessState(),keys=ownKeys();
 const mode=S&&S.mode,prov=mode?PROV[mode]||mode:'—';
 const tag=st==='active'?'ok':st==='expired'?'mid':'neu';
 let pc='neu',pl=dd('pnot'),pAt='';
 if(st!=='active'){pl=dd('pnone')}
 else if(provChk&&provChk.busy){pl=dd('pbusy')}
 else if(provChk&&provChk.res&&provChk.addr===S.address){const r=provChk.res;pc=r.c==='ok'?'ok':r.c==='bad'?'bad':'mid';pl=r.s;pAt=' · '+tmFmt('pat',{t:new Date(provChk.at).toLocaleTimeString(lang==='bn'?'bn-BD':'en-GB',{hour:'2-digit',minute:'2-digit'})})}
 let storeHtml;
 if(keys===null)storeHtml='<p>'+esc(dd('unavail'))+'</p>';
 else{
  const rd=keys.filter(k=>/^tm_read_/.test(k)),fixed=keys.filter(k=>!/^tm_read_/.test(k));
  let sessOnly=false;try{sessOnly=!!sessionStorage.getItem('tm_splash')}catch(e){}
  const rows=fixed.map(k=>'<tr><td>'+esc(dd('k_'+k))+'</td><td><code>'+esc(k)+'</code></td></tr>');
  if(rd.length)rows.push('<tr><td>'+esc(dd('k_read'))+' ('+rd.length+')</td><td><code>tm_read_*</code></td></tr>');
  if(sessOnly)rows.push('<tr><td>'+esc(dd('sess_only'))+'</td><td><code>tm_splash</code></td></tr>');
  storeHtml='<div class="row2"><b>'+esc(dd('items'))+'</b><span>'+keys.length+'</span></div><div class="row2"><b>'+esc(dd('size'))+'</b><span>'+fmtB(bytes(keys))+'</span></div>'+
   (rows.length?'<table><thead><tr><th>'+esc(dd('store'))+'</th><th>Key</th></tr></thead><tbody>'+rows.join('')+'</tbody></table>':'<p>'+esc(t('x_clr_none'))+'</p>')}
 const perm=permNow(),on=!!prefs().alerts.browser&&perm==='granted';
 b.innerHTML=
 '<div class="xcard"><h2>'+esc(dd('sess'))+'</h2>'+
  '<div class="row2"><b>Status</b><span><span class="xtag '+tag+'">'+esc(st==='none'?dd('none'):dd(st))+'</span></span></div>'+
  (st==='active'?'<div class="row2"><b>'+esc(dd('addr'))+'</b><span dir="ltr">'+esc(S.address)+'</span></div><div class="row2"><b>'+esc(dd('prov'))+'</b><span>'+esc(prov)+'</span></div><div class="row2"><b>'+esc(dd('left'))+'</b><span id="dashLeft"></span></div><div class="row2"><b>'+esc(dd('msgs'))+'</b><span>'+msgs.length+'</span></div>':'')+
  '<div class="row2"><b>'+esc(dd('pstat'))+'</b><span><span class="xtag '+pc+'">'+esc(pl)+'</span>'+esc(pAt)+(st==='active'?' <button type="button" class="btn s" id="dChk" style="padding:4px 12px;font-size:.82rem"'+(provChk&&provChk.busy?' disabled':'')+'>'+esc(dd('pchk'))+'</button>':'')+'<br><small>'+esc(dd('pnote'))+'</small></span></div>'+
 '</div>'+
 '<div class="xcard"><h2>'+esc(dd('where'))+'</h2>'+
  '<div class="row2"><b>'+esc(dd('w1'))+'</b><span>'+esc(dd('w1d'))+'</span></div>'+
  '<div class="row2"><b>'+esc(dd('w2'))+'</b><span>'+(keys===null?esc(dd('unk')):keys.length+' · '+fmtB(bytes(keys)))+'</span></div>'+
  '<div class="row2"><b>'+esc(dd('w3'))+'</b><span>'+esc(dd('w3d'))+'</span></div>'+
  '<div class="row2"><b>'+esc(dd('w4'))+'</b><span>'+esc(mode==='nz'?dd('w4nz'):mode?dd('w4o'):dd('w4n'))+'</span></div></div>'+
 '<div class="xcard"><h2>'+esc(dd('notif'))+'</h2><div class="row2"><b>'+esc(dd('perm'))+'</b><span>'+esc(permLabel(perm))+'</span></div><div class="row2"><b>'+esc(dd('setting'))+'</b><span>'+esc(dd(on?'on':'off'))+'</span></div><p>'+esc(dd('notifd'))+'</p><div class="xact"><button type="button" class="btn s" data-open="settings">'+esc(t('a_set'))+'</button></div></div>'+
 '<div class="xcard"><h2>'+esc(dd('store'))+'</h2>'+storeHtml+'</div>'+
 '<div class="xcard"><h2>'+esc(dd('act'))+'</h2><p>'+esc(dd('note'))+'</p><div class="xact"><button type="button" class="btn xbtn-danger" id="dClr">'+esc(dd('clr'))+'</button><button type="button" class="btn s" id="dDel"'+(S?'':' disabled')+'>'+esc(dd('del'))+'</button><a class="btn s" href="/privacy/">'+esc(dd('pol'))+'</a><a class="btn s" href="/terms/">'+esc(dd('ter'))+'</a></div></div>';
 if($('dChk'))$('dChk').onclick=async()=>{if(!S)return;const a=S.address,md=S.mode;provChk={busy:true};renderDash();let r;try{r=await checkCurrentProvider(md)}catch(e){r=unverifiedResult()}provChk=S&&S.address===a?{at:Date.now(),res:r,addr:a}:null;if(pg('dash').classList.contains('on'))renderDash()};
 $('dClr').onclick=()=>openClear($('dClr'));$('dDel').onclick=()=>{$('bDel').click()};
 tickDash()}
function tickDash(){const el=$('dashLeft');if(!el||!S)return;const l=Number(S.expires)-Date.now();el.textContent=l>0?fmtMs(l):dd('expired')}
setInterval(()=>{if(pg('dash').classList.contains('on'))tickDash()},1000);

/* --- clear local data --- */
let clrOpener=null;
const clr=document.createElement('dialog');clr.id='clrDlg';clr.className='sheet mid';clr.setAttribute('aria-labelledby','clrH');
clr.innerHTML='<div class="sh-in"><div class="sh-h"><h2 id="clrH"></h2><button type="button" class="ib" data-close id="clrX"><svg class="i" data-ic="x" aria-hidden="true"></svg></button></div><div class="sh-b"><h3 id="clrW"></h3><ul id="clrL"></ul><p class="hint" id="clrSp"></p><h3 id="clrN"></h3><ul id="clrNo"></ul><label class="keep"><input type="checkbox" id="clrKeep" checked><span id="clrKT"></span></label><div class="btns"><button type="button" class="btn xbtn-danger" id="clrGo"></button><button type="button" class="btn s" id="clrCancel" data-close></button></div></div></div>';
document.body.appendChild(clr);
clr.addEventListener('click',e=>{if(e.target===clr||e.target.closest('[data-close]'))clr.close()});
clr.addEventListener('close',()=>{if(clrOpener&&clrOpener.focus)try{clrOpener.focus()}catch(e){}});
function clrSummary(){const keys=ownKeys();if(keys===null)return null;const c={sess:0,pref:0,ui:0,recent:0,read:0,tour:0};
 keys.forEach(k=>{if(k==='tm_session')c.sess++;else if(k==='tm_prefs'||k==='tm_mask')c.pref++;else if(k==='tm_lang'||k==='tm_dark')c.ui++;else if(k==='tm_recent')c.recent++;else if(/^tm_read_/.test(k))c.read++;else if(k==='tm_onboard_dismissed')c.tour++});return{keys,c}}
function clrFill(){const sm=clrSummary(),keep=$('clrKeep').checked;
 $('clrW').textContent=t('x_clr_will');
 if(sm===null){$('clrL').innerHTML='<li>'+esc(t('x_clr_blocked'))+'</li>';$('clrGo').disabled=true;return}
 const k=sm.keys,has=x=>k.indexOf(x)>=0,row=(label,keys)=>'<li>'+esc(label)+' <code>'+esc(keys)+'</code></li>';
 const out=[],kept=[];
 if(has('tm_session'))out.push(row(dd('k_tm_session'),'tm_session'));
 const pk=['tm_prefs','tm_mask'].filter(has);if(pk.length)out.push(row(dd('k_tm_prefs'),pk.join(', ')));
 if(has('tm_recent'))out.push(row(dd('k_tm_recent'),'tm_recent'));
 if(sm.c.read)out.push(row(dd('k_read')+' ('+sm.c.read+')','tm_read_*'));
 if(has('tm_onboard_dismissed'))out.push(row(dd('k_tm_onboard_dismissed'),'tm_onboard_dismissed'));
 const uk=['tm_lang','tm_dark'].filter(has);if(uk.length)(keep?kept:out).push(row(dd('k_tm_lang')+' / '+dd('k_tm_dark'),uk.join(', ')));
 let sp=false;try{sp=sessionStorage.getItem('tm_splash')!==null}catch(e){}
 if(sp)out.push(row(t('x_clr_splash'),'sessionStorage: tm_splash'));
 if(S)out.unshift('<li>'+esc(t('x_clr_closed'))+'</li>');
 $('clrL').innerHTML=(out.length?out.join(''):'<li>'+esc(t('x_clr_none'))+'</li>')+(kept.length?'</ul><h3>'+esc(t('x_clr_kept'))+'</h3><ul>'+kept.join(''):'');
 $('clrSp').textContent=t('x_clr_spnote');
 $('clrGo').disabled=!out.length}
function openClear(from){clrOpener=from||document.activeElement;
 $('clrH').textContent=t('x_clr_t');$('clrN').textContent=t('x_clr_wont');$('clrKT').textContent=t('x_clr_keep');$('clrGo').textContent=t('x_clr_go');$('clrCancel').textContent=t('x_clr_cancel');$('clrX').setAttribute('aria-label',t('set_close'));
 clrFill();$('clrKeep').onchange=clrFill;
 $('clrNo').innerHTML='<li>'+esc(t('x_clr_wont1'))+'</li><li>'+esc(t('x_clr_wont2'))+'</li>';
 if(!window.HTMLDialogElement||!clr.showModal){clr.setAttribute('open','')}else{try{clr.showModal()}catch(e){clr.setAttribute('open','')}}
 if($('clrGo').disabled)$('clrCancel').focus();else $('clrGo').focus()}
window.tmOpenClear=openClear;
function doClear(){const keep=$('clrKeep').checked;let removed=0,failed=0;
 const keys=ownKeys();
 if(keys===null){clr.close();toast(t('x_clr_blocked'),true);resetUiAfterClear(keep);return}
 keys.forEach(k=>{if(keep&&(k==='tm_lang'||k==='tm_dark'))return;try{localStorage.removeItem(k);if(localStorage.getItem(k)===null)removed++;else failed++}catch(e){failed++}});
 try{sessionStorage.removeItem('tm_splash')}catch(e){}
 clr.close();resetUiAfterClear(keep);
 if(failed)toast(tmFmt('x_clr_part',{n:failed}),true);else toast(tmFmt('x_clr_ok',{n:removed}))}
function resetUiAfterClear(keep){
 try{stopTimers();S=null;expiredState=false;tmEmit('tm:session-end');msgs=[];seen.clear();AN={};FRESH.clear();bodyIndex.clear();closeReader()}catch(e){}
 MASK=false;INBOX_FILTER='all';$('inboxFilter').value='all';$('inboxSearch').value='';
 if(!keep){lang='en';setTheme(matchMedia('(prefers-color-scheme:dark)').matches);try{localStorage.removeItem('tm_dark')}catch(e){}}
 try{typeof chipHide==='function'&&chipHide(true)}catch(e){}try{typeof rcBtn==='function'&&rcBtn()}catch(e){}
 try{$('addr').textContent=t('noinbox');$('exp').textContent='';status('');syncSettings()}catch(e){}
 try{applyLang()}catch(e){}tourIdx=0;if(!store.get('tm_onboard_dismissed',false))$('tmOnboard').hidden=false;
 try{tmTourSafe()}catch(e){}}
function tmTourSafe(){tourRender()}
$('clrGo').onclick=doClear;

/* --- OTP center --- */
function renderOtp(){const b=head('otp','x_otp_lead');
 const rows=Object.keys(AN).map(k=>AN[k]).filter(a=>a&&a.otp).sort((a,c)=>(c.ts||0)-(a.ts||0));
 const pending=msgs.filter(m=>!AN[m.id]).length;
 let h='<div class="xcard"><p>'+esc(t('x_otp_note'))+'</p>'+(MASK?'<p>'+esc(t('x_otp_hidden'))+'</p>':'')+(pending?'<p role="status">'+esc(tmFmt('x_otp_pending',{n:pending}))+'</p>':'')+'</div>';
 if(!rows.length)h+='<div class="xcard"><h3>'+esc(t('x_otp_empty_t'))+'</h3><p>'+esc(t('x_otp_empty_d'))+'</p></div>';
 else h+=rows.map(a=>{const o=a.otp,svc=(a.service&&a.service.name)||(a.from||'');
  return'<div class="xcard otpc" data-id="'+esc(a.id)+'"><div class="oc-m"><b>'+esc(svc)+'</b><small>'+esc(a.subject||t('nosub'))+' · '+esc(ago(a.ts||Date.now()))+'</small><small class="oexp" data-oexp="'+esc(o.expiresAt||'')+'" data-txt="'+esc(o.expiryText||'')+'" style="display:block"></small></div><span class="oc-code" dir="ltr">'+otpShow(o.code)+'</span><div class="xact" style="margin:0"><button type="button" class="btn p" data-oc="copy">'+esc(t('s_copy'))+'</button><button type="button" class="btn s" data-oc="view">'+esc(t('x_otp_view'))+'</button></div></div>'}).join('');
 b.innerHTML=h;tickOtp()}
pg('otp').addEventListener('click',e=>{const bt=e.target.closest('[data-oc]');if(!bt)return;const card=bt.closest('[data-id]'),a=card&&AN[card.dataset.id];if(!a)return;
 if(bt.dataset.oc==='copy')cpOtp(a.otp.code);else{location.hash='#/home';setTimeout(()=>openMsg(a.id),80)}});
tmOn('tm:code-ready',()=>{if(pg('otp').classList.contains('on'))renderOtp()});

/* --- diagnostics --- */
function diag(){
 let store_ok='yes';try{localStorage.setItem('tm__t','1');localStorage.removeItem('tm__t')}catch(e){store_ok='blocked'}
 const st=sessState(),dom=S&&S.address?(S.address.split('@')[1]||'?'):'-';
 const left=S&&st==='active'?Math.max(0,Math.round((Number(S.expires)-Date.now())/60000))+' min':'-';
 const perm=permNow();
 return['TachiMail diagnostics (no message text, no codes, no full address)',
  'App version: '+TM_VERSION,'Time: '+new Date().toISOString(),'Language: '+lang+' | Theme: '+document.documentElement.dataset.theme,
  'Browser: '+String(navigator.userAgent||'').slice(0,160),'Online: '+(navigator.onLine?'yes':'no'),'Local storage: '+store_ok,
  'Inbox: '+st+' | provider: '+(S&&S.mode?PROV[S.mode]||S.mode:'-')+' | address domain: '+dom+' | time left: '+left,
  'Messages in inbox: '+msgs.length,'Notifications: permission='+perm+', setting='+(prefs().alerts.browser?'on':'off')].join('\n')}

/* --- troubleshooting --- */
const B=(en,bn)=>({en,bn});
const TS={
 start:{q:B('What is the problem?','সমস্যাটি কী?'),o:[[B('No email arrived','ইমেইল আসেনি'),'nomail'],[B('The code was not detected','কোড ধরা পড়েনি'),'nocode'],[B('Inbox expired or cannot be created','ইনবক্সের মেয়াদ শেষ বা তৈরি হচ্ছে না'),'noinbox'],[B('Notifications are not working','নোটিফিকেশন কাজ করছে না'),'nonotif'],[B('A website rejects my address','কোনো ওয়েবসাইট ঠিকানাটি নিচ্ছে না'),'rej'],[B('The page looks broken','পেজ ঠিকমতো দেখাচ্ছে না'),'broken']]},
 nomail:{q:B('Did you copy the address with the Copy button and submit the form on the website?','আপনি কি Copy বাটন দিয়ে ঠিকানা কপি করে ওয়েবসাইটে ফর্ম সাবমিট করেছেন?'),o:[[B('Yes','হ্যাঁ'),'nomail2'],[B('Not sure','নিশ্চিত না'),'nomail_a']]},
 nomail_a:{a:{t:B('Try again','আবার চেষ্টা করুন'),s:[B('Press Copy and paste the address instead of typing it. A single wrong letter sends mail elsewhere.','Copy চাপুন এবং ঠিকানা টাইপ না করে পেস্ট করুন। একটি অক্ষর ভুল হলে মেইল অন্য জায়গায় যায়।'),B('Submit the form again on the website.','ওয়েবসাইটে আবার ফর্ম সাবমিট করুন।'),B('Wait a minute, then press Refresh.','এক মিনিট অপেক্ষা করে Refresh চাপুন।')]}},
 nomail2:{q:B('Has it been more than 2 minutes?','২ মিনিটের বেশি হয়েছে কি?'),o:[[B('Yes','হ্যাঁ'),'nomail_b'],[B('No','না'),'nomail_c']]},
 nomail_c:{a:{t:B('Give it a little time','একটু সময় দিন'),s:[B('TachiMail checks for new mail every 8 seconds (every 30 seconds after repeated network errors).','TachiMail প্রতি ৮ সেকেন্ডে নতুন মেইল দেখে (বারবার নেটওয়ার্ক ত্রুটি হলে প্রতি ৩০ সেকেন্ডে)।'),B('Press Refresh to check right now.','এখনই দেখতে Refresh চাপুন।'),B('Some websites take a few minutes to send the email.','কিছু ওয়েবসাইট ইমেইল পাঠাতে কয়েক মিনিট নেয়।')]}},
 nomail_b:{a:{t:B('Mail may be blocked or delayed','মেইল আটকে বা দেরি হতে পারে'),s:[B('Press Refresh and check the Status page to see whether the mail services respond.','Refresh চাপুন এবং স্ট্যাটাস পেজে দেখুন মেইল সার্ভিসগুলো সাড়া দিচ্ছে কি না।'),B('Use the website’s "Resend" option once.','ওয়েবসাইটের "Resend" অপশন একবার ব্যবহার করুন।'),B('Some websites block temporary email addresses and never send anything. TachiMail cannot change that.','কিছু ওয়েবসাইট অস্থায়ী ইমেইল ঠিকানা ব্লক করে এবং কিছুই পাঠায় না। TachiMail তা বদলাতে পারে না।'),B('If your inbox expired meanwhile, generate a new address and start again.','এর মধ্যে ইনবক্সের মেয়াদ শেষ হলে নতুন ঠিকানা বানিয়ে আবার শুরু করুন।')],st:1}},
 nocode:{q:B('Is the email open in the reader?','ইমেইলটি কি রিডারে খোলা আছে?'),o:[[B('Yes','হ্যাঁ'),'nocode_a'],[B('No','না'),'nocode_b']]},
 nocode_a:{a:{t:B('Read the code from the email','ইমেইল থেকে নিজে কোড পড়ুন'),s:[B('Code detection can miss unusual formats, and it cannot read codes inside images.','অস্বাভাবিক ফরম্যাটে কোড ধরা নাও পড়তে পারে, আর ছবির ভেতরের কোড পড়া যায় না।'),B('Read the code directly in the message body.','মেসেজের লেখা থেকে সরাসরি কোড দেখে নিন।'),B('If many emails are missed, send feedback describing the email style without sharing the code.','অনেক ইমেইলে কোড মিস হলে কোড না দিয়ে ইমেইলের ধরন জানিয়ে মতামত পাঠান।')],fb:1}},
 nocode_b:{a:{t:B('Open the message first','আগে মেসেজটি খুলুন'),s:[B('Click the message in the inbox list. Detection runs after it loads.','ইনবক্স তালিকায় মেসেজে ক্লিক করুন। লোড হওয়ার পর কোড খোঁজা হয়।'),B('If it says it could not check the message, press Refresh and open it again.','যাচাই করতে পারেনি বললে Refresh চেপে আবার খুলুন।'),B('Or open the OTP Center page to see all detected codes.','অথবা সব কোড দেখতে OTP সেন্টার পেজ খুলুন।')]}},
 noinbox:{q:B('What do you see?','আপনি কী দেখছেন?'),o:[[B('"This inbox has expired"','"এই ইনবক্সের মেয়াদ শেষ"'),'noinbox_a'],[B('An error when generating','ঠিকানা বানাতে ত্রুটি'),'noinbox_b']]},
 noinbox_a:{a:{t:B('Make a new address','নতুন ঠিকানা বানান'),s:[B('An address lasts about one hour. An expired inbox cannot be reopened.','একটি ঠিকানা প্রায় এক ঘণ্টা চলে। মেয়াদ শেষ ইনবক্স আর খোলা যায় না।'),B('Press Generate to get a new address.','নতুন ঠিকানা পেতে Generate চাপুন।')]}},
 noinbox_b:{a:{t:B('Check your connection and the services','কানেকশন ও সার্ভিস দেখুন'),s:[B('Check your internet connection.','ইন্টারনেট কানেকশন দেখুন।'),B('TachiMail tries three mail services in turn. The Status page shows which ones respond.','TachiMail পর্যায়ক্রমে তিনটি মেইল সার্ভিস চেষ্টা করে। কোনগুলো সাড়া দিচ্ছে তা স্ট্যাটাস পেজে দেখা যায়।'),B('Ad blockers, VPNs or strict privacy extensions can block the services. Try turning them off for this site.','অ্যাড ব্লকার, VPN বা কড়া প্রাইভেসি এক্সটেনশন সার্ভিস ব্লক করতে পারে। এই সাইটের জন্য বন্ধ করে দেখুন।'),B('Wait a minute and try again.','এক মিনিট পর আবার চেষ্টা করুন।')],st:1}},
 nonotif:{q:B('Which is closest?','কোনটি সবচেয়ে কাছের?'),o:[[B('The browser says notifications are blocked','ব্রাউজার বলছে নোটিফিকেশন ব্লক করা'),'nonotif_a'],[B('Allowed, but nothing shows up','অনুমতি আছে, কিন্তু কিছু দেখা যায় না'),'nonotif_b'],[B('I closed the TachiMail tab','আমি TachiMail ট্যাব বন্ধ করেছি'),'nonotif_c']]},
 nonotif_a:{a:{t:B('Allow notifications for this site','এই সাইটে নোটিফিকেশন অনুমতি দিন'),s:[B('Open your browser’s site settings for this page and set Notifications to Allow.','ব্রাউজারে এই পেজের সাইট সেটিংস খুলে Notifications "Allow" করুন।'),B('Reload the page, open Settings in TachiMail and switch browser notifications on.','পেজ রিলোড করুন, TachiMail-এর Settings-এ গিয়ে ব্রাউজার নোটিফিকেশন চালু করুন।'),B('TachiMail can never override a blocked permission.','ব্লক করা অনুমতি TachiMail নিজে বদলাতে পারে না।')]}},
 nonotif_b:{a:{t:B('Check how alerts work','অ্যালার্ট কীভাবে কাজ করে দেখুন'),s:[B('Alerts show when the TachiMail tab is in the background. While you look at the tab, you only see the in-page alert.','TachiMail ট্যাব ব্যাকগ্রাউন্ডে থাকলে অ্যালার্ট আসে। ট্যাবটি সামনে থাকলে শুধু পেজের ভেতরের অ্যালার্ট দেখা যায়।'),B('Check your device’s Do Not Disturb or Focus mode.','ডিভাইসের Do Not Disturb বা Focus মোড দেখুন।'),B('Use "Send test notification" in Settings.','Settings-এ "Send test notification" ব্যবহার করুন।')]}},
 nonotif_c:{a:{t:B('Alerts need an open tab','অ্যালার্টের জন্য ট্যাব খোলা লাগে'),s:[B('TachiMail has no background server, so it cannot alert you after every tab is closed.','TachiMail-এর ব্যাকগ্রাউন্ড সার্ভার নেই, তাই সব ট্যাব বন্ধ হলে অ্যালার্ট দিতে পারে না।'),B('Keep one TachiMail tab open (it can stay in the background).','একটি TachiMail ট্যাব খোলা রাখুন (ব্যাকগ্রাউন্ডে থাকলেও চলবে)।')]}},
 rej:{a:{t:B('The website decides this','এটি ওয়েবসাইটের সিদ্ধান্ত'),s:[B('Some websites block known temporary email domains. TachiMail cannot change that.','কিছু ওয়েবসাইট পরিচিত অস্থায়ী ইমেইল ডোমেইন ব্লক করে। TachiMail তা বদলাতে পারে না।'),B('You can generate a new address, but a different address may be blocked too.','নতুন ঠিকানা বানাতে পারেন, তবে সেটিও ব্লক হতে পারে।'),B('For accounts that matter, use a permanent email address instead.','গুরুত্বপূর্ণ অ্যাকাউন্টের জন্য স্থায়ী ইমেইল ঠিকানা ব্যবহার করুন।')]}},
 broken:{a:{t:B('Try these fixes','এগুলো চেষ্টা করুন'),s:[B('Reload the page.','পেজ রিলোড করুন।'),B('Try an up-to-date browser, or another one.','আপডেটেড বা অন্য একটি ব্রাউজার চেষ্টা করুন।'),B('Turn off extensions that block scripts or styles for this site.','এই সাইটে স্ক্রিপ্ট বা স্টাইল ব্লক করে এমন এক্সটেনশন বন্ধ করুন।'),B('Copy diagnostics and send them with feedback.','ডায়াগনস্টিকস কপি করে মতামতের সাথে পাঠান।')],fb:1}}
};
let hs={node:'start',stack:[]};let diagShown=false;
function renderHelp(){const b=head('help','x_help_lead'),n=TS[hs.node];let h='';
 if(n.q){h='<div class="xcard"><p class="tsq" id="tsq">'+esc(g(n.q))+'</p><div class="tso">'+n.o.map(o=>'<button type="button" class="btn s" data-hs="'+o[1]+'">'+esc(g(o[0]))+'</button>').join('')+'</div></div>'}
 else{const a=n.a;h='<div class="xcard tsl"><p class="tsq" id="tsq">'+esc(g(a.t))+'</p><ol>'+a.s.map(s=>'<li>'+esc(g(s))+'</li>').join('')+'</ol><div class="xact">'+
  (a.st?'<a class="btn s" href="#/status">'+esc(t('x_hs_status'))+'</a>':'')+(a.fb?'<a class="btn s" href="#/feedback">'+esc(t('x_hs_fb'))+'</a>':'')+'</div></div>'}
 h+='<div class="xact">'+(hs.stack.length?'<button type="button" class="btn s" data-hs="__back">'+esc(t('x_back'))+'</button>':'')+(hs.node!=='start'?'<button type="button" class="btn s" data-hs="__start">'+esc(t('x_hs_restart'))+'</button>':'')+'<button type="button" class="btn s" id="tsDiag">'+esc(t('x_hs_diag'))+'</button><button type="button" class="btn s" data-tour>'+esc(t('x_hs_tour'))+'</button></div>';
 h+='<p class="hint" style="margin-top:10px">'+esc(t('x_hs_diag_n'))+'</p><pre class="diag" id="tsPre" tabindex="0" '+(diagShown?'':'hidden')+'></pre>';
 b.innerHTML=h;if(diagShown)$('tsPre').textContent=diag();
 $('tsDiag').onclick=()=>{diagShown=true;const pre=$('tsPre');pre.hidden=false;pre.textContent=diag();copy(diag(),t('x_hs_diag_ok'))}}
pg('help').addEventListener('click',e=>{const bt=e.target.closest('[data-hs]');if(!bt)return;const v=bt.dataset.hs;
 if(v==='__back')hs.node=hs.stack.pop()||'start';else if(v==='__start'){hs={node:'start',stack:[]}}else{hs.stack.push(hs.node);hs.node=v}
 renderHelp();const q=$('tsq');if(q){q.setAttribute('tabindex','-1');q.focus()}});

/* --- feedback --- */
function renderFb(){const b=head('fb','x_fb_lead');const old={ty:$('fbType')?$('fbType').value:'bug',m:$('fbMsg')?$('fbMsg').value:'',d:$('fbDiag')?$('fbDiag').checked:false};
 b.innerHTML='<form class="xcard xf" id="fbForm" novalidate><label for="fbType">'+esc(t('x_fb_type'))+'</label><select id="fbType"><option value="bug">'+esc(t('x_fb_bug'))+'</option><option value="feature">'+esc(t('x_fb_feature'))+'</option><option value="general">'+esc(t('x_fb_general'))+'</option></select>'+
  '<label for="fbMsg">'+esc(t('x_fb_msg'))+'</label><textarea id="fbMsg" maxlength="3000" aria-describedby="fbErr fbCnt"></textarea><div class="hint" id="fbCnt" aria-live="off"></div><p class="ferr" id="fbErr" role="alert"></p>'+
  '<label class="fchk"><input type="checkbox" id="fbDiag"><span>'+esc(t('x_fb_diag'))+'</span></label>'+
  '<div class="xact"><button type="button" class="btn p" id="fbMail">'+esc(t('x_fb_mail'))+'</button><button type="button" class="btn s" id="fbCopy">'+esc(t('x_fb_copy'))+'</button></div><p class="hint" id="fbStat" role="status" style="margin-top:10px"></p><p class="hint">'+esc(t('x_fb_note'))+'</p></form>';
 $('fbType').value=old.ty;$('fbMsg').value=old.m;$('fbDiag').checked=old.d;
 const cnt=()=>{$('fbCnt').textContent=tmFmt('x_fb_count',{n:$('fbMsg').value.trim().length})};cnt();
 $('fbMsg').addEventListener('input',()=>{cnt();if($('fbMsg').getAttribute('aria-invalid')){$('fbMsg').removeAttribute('aria-invalid');$('fbErr').textContent=''}});
 $('fbCopy').onclick=()=>{const x=fbText();if(x)copy(x,t('x_fb_copied'))};
 $('fbMail').onclick=()=>{const x=fbText();if(!x)return;const ty=$('fbType').selectedOptions[0].textContent;
  const subj='TachiMail feedback: '+ty,url='mailto:'+SUPPORT_MAIL+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(x);
  if(url.length>1800){$('fbStat').textContent=tmFmt('x_fb_toolong',{m:SUPPORT_MAIL});return}
  location.href=url;$('fbStat').textContent=tmFmt('x_fb_opened',{m:SUPPORT_MAIL})}}
function fbText(){const m=$('fbMsg'),v=m.value.trim();let err='';
 if(v.length<10)err=t('x_fb_short');else if(v.length>1500)err=t('x_fb_long');
 if(err){m.setAttribute('aria-invalid','true');$('fbErr').textContent=err;m.focus();return''}
 m.removeAttribute('aria-invalid');$('fbErr').textContent='';
 return 'TachiMail feedback\nType: '+$('fbType').selectedOptions[0].textContent+'\n\n'+v+($('fbDiag').checked?'\n\n---\n'+diag():'')}

/* --- what's new (real releases only) --- */
const V4={en:['Inbox search now has a clear button, a result count and a short delay while you type. Unread messages are announced to screen readers, not only marked in colour.','Quick tour for first-time users, with a note that some sites reject temporary email. You can reopen it from Settings.','Emails: links open safely (no referrer, no opener) and links with unsafe address types are turned off.','Suspicious-email warning with a "Why am I seeing this?" explanation.','OTP Center page listing the codes found in your current inbox.','Privacy Dashboard, and a safer "Clear local data" that removes only TachiMail’s own items and tells you what it will and will not remove.','QR code now shows a clear message instead of failing silently.','Troubleshooting guide with a privacy-safe diagnostics copy button, and a feedback page that opens an email draft.','Search now looks through the text of every message on demand (not only the first 40), cancels outdated lookups and avoids repeat requests.','QR Share sends the QR image where your browser allows it, and says clearly when it can only share the address as text.','The dashboard shows "no inbox" as a neutral state and only shows the provider as working after a real check.','Fixed colours that were missing in light and dark mode.'],
 bn:['ইনবক্স সার্চে এখন মোছার বাটন, ফলাফলের সংখ্যা এবং টাইপ করার সময় সামান্য বিরতি আছে। অপঠিত মেসেজ শুধু রঙে নয়, স্ক্রিন রিডারেও জানানো হয়।','নতুন ব্যবহারকারীদের জন্য কুইক ট্যুর, সাথে কিছু সাইট অস্থায়ী ইমেইল নেয় না — সে বিষয়ে নোট। সেটিংস থেকে আবার খোলা যায়।','ইমেইলের লিংক নিরাপদে খোলে (রেফারার ও ওপেনার ছাড়া) এবং অনিরাপদ ঠিকানার ধরনের লিংক বন্ধ থাকে।','সন্দেহজনক ইমেইলের সতর্কতা, সাথে "এটি কেন দেখছি?" ব্যাখ্যা।','বর্তমান ইনবক্সে পাওয়া কোডের তালিকা নিয়ে OTP সেন্টার পেজ।','প্রাইভেসি ড্যাশবোর্ড এবং আরও নিরাপদ "লোকাল ডেটা মুছুন", যা শুধু TachiMail-এর নিজের আইটেম মোছে এবং কী মুছবে ও কী মুছবে না তা জানায়।','QR কোড এখন নীরবে ব্যর্থ না হয়ে স্পষ্ট বার্তা দেখায়।','প্রাইভেসি-নিরাপদ ডায়াগনস্টিকস কপি বাটনসহ সমস্যা সমাধান গাইড এবং ইমেইল ড্রাফট খোলার মতামত পেজ।','সার্চ এখন চাহিদামতো প্রতিটি মেসেজের লেখায় খোঁজে (শুধু প্রথম ৪০টিতে নয়), পুরনো খোঁজা বাতিল করে এবং বারবার একই অনুরোধ এড়ায়।','ব্রাউজার অনুমতি দিলে QR শেয়ারে QR ছবি যায়, আর শুধু ঠিকানা টেক্সট হিসেবে শেয়ার করা গেলে তা স্পষ্ট করে জানায়।','ড্যাশবোর্ডে ‘ইনবক্স নেই’ অবস্থা নিরপেক্ষভাবে দেখায় এবং আসল যাচাইয়ের পরই প্রোভাইডার ঠিক আছে বলে দেখায়।','লাইট ও ডার্ক মোডে অনুপস্থিত রঙ ঠিক করা হয়েছে।']};
function renderNew(){const b=head('new','x_new_lead');const hist=t('hist').slice().reverse();
 let h='<div class="xrel"><h3>v'+TM_VERSION+' · '+esc(g({en:'Nov 2026',bn:'নভেম্বর ২০২৬'}))+' <span class="xtag ok">'+esc(t('x_new_cur'))+'</span></h3><small>'+esc(g({en:'User-centric update',bn:'ব্যবহারকারী-কেন্দ্রিক আপডেট'}))+'</small><ul>'+V4[lang].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>';
 h+=hist.map(x=>'<div class="xrel"><h3>'+esc(x[0])+'</h3><small>'+esc(x[1])+'</small><ul><li>'+esc(x[2])+'</li></ul></div>').join('');
 b.innerHTML=h}

/* --- suspicious email banner --- */
const FREE=/^(gmail|googlemail|outlook|hotmail|live|yahoo|ymail|icloud|me|proton|protonmail|aol|msn|gmx|zoho|yandex)\./i;
const brandDoms=n=>Object.keys(SVC).filter(d=>SVC[d]===n&&!FREE.test(d));
function suspReasons(m,a){const r=[];if(!m)return r;
 const dom=String(m.from||'').split('@')[1]||'',dl=dom.toLowerCase(),nm=String(m.name||'');
 if(dl&&nm){
  if(/[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(nm)){const na=(nm.match(/[^\s@<]+@([^\s@>]+)/)||[])[1];if(na&&na.toLowerCase()!==dl)r.push(['nameaddr'])}
  const brands=Array.from(new Set(Object.keys(SVC).map(k=>SVC[k])));
  for(const bn of brands){const key=bn.toLowerCase().split(' ')[0].replace(/[^a-z0-9]/g,'');if(key.length<4)continue;
   if(new RegExp('(^|[^a-z0-9])'+key+'([^a-z0-9]|$)','i').test(nm)){const ok=dl.indexOf(key)>=0||brandDoms(bn).some(d=>dl===d||dl.endsWith('.'+d));if(!ok){r.push(['brand',bn,dom]);break}}}}
 if(a&&!a.failed){const ls=[a.primaryLink].concat(a.links||[]).filter(Boolean).filter(x=>x.warnings&&x.warnings.length);
  if(ls.length){const ws=Array.from(new Set(ls.reduce((s,x)=>s.concat(x.warnings),[])));r.push(['links',ls.length,ws.map(w=>t('w_'+w)).join(', ')])}}
 const bl=$('rb')._blocked||0;if(bl)r.push(['blocked',bl]);
 return r}
function suspRender(){const el=$('susp');if(!el)return;
 if(!openId||!cur||$('rd').style.display==='none'){el.hidden=true;el.innerHTML='';return}
 const r=suspReasons(cur,SM);if(!r.length){el.hidden=true;el.innerHTML='';return}
 const li=r.map(x=>x[0]==='brand'?tmFmt('x_susp_brand',{b:x[1],c:x[1],d:x[2]}):x[0]==='nameaddr'?t('x_susp_nameaddr'):x[0]==='links'?tmFmt('x_susp_links',{n:x[1],w:x[2]}):tmFmt('x_susp_blocked',{n:x[1]}));
 el.hidden=false;el.innerHTML='<b><svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+IC.flag+'</svg><span></span></b><ul></ul><details><summary></summary><p></p></details>';
 el.querySelector('b span').textContent=t('x_susp_t');el.querySelector('ul').innerHTML=li.map(x=>'<li>'+esc(x)+'</li>').join('');el.querySelector('summary').textContent=t('x_susp_why');el.querySelector('p').textContent=t('x_susp_expl')}
const _rs=renderSmart;renderSmart=function(){_rs();suspRender()};

/* ---------- privacy policy: add a section for the new local features ---------- */
try{
 PRIVACY_POLICY.en.sections.splice(-1,0,['Local data, the dashboard and clearing','The Privacy Dashboard page only reads what TachiMail has stored in your browser. "Clear local data" removes only TachiMail’s own items (session, preferences, language and theme, recently used inboxes, read markers and tour state, plus the intro flag "tm_splash" in this tab’s sessionStorage); it does not remove anything from the mail provider or from other websites. Read markers are kept per inbox address on this device only. Suspicious-email warnings, code detection and the OTP Center run on your device. Browser notifications work only while a TachiMail tab is open. The Feedback page and the diagnostics button create text on your device; nothing is sent unless you send it from your email app, and diagnostics never include message text, codes or your full address.']);
 PRIVACY_POLICY.bn.sections.splice(-1,0,['লোকাল ডেটা, ড্যাশবোর্ড ও মুছে ফেলা','প্রাইভেসি ড্যাশবোর্ড শুধু আপনার ব্রাউজারে TachiMail যা রেখেছে তা দেখায়। "লোকাল ডেটা মুছুন" শুধু TachiMail-এর নিজের আইটেম (সেশন, পছন্দ, ভাষা ও থিম, সাম্প্রতিক ইনবক্স, পঠিত চিহ্ন, ট্যুরের অবস্থা এবং এই ট্যাবের sessionStorage-এর ইন্ট্রো ফ্ল্যাগ "tm_splash") মোছে; মেইল প্রোভাইডার বা অন্য ওয়েবসাইটের কিছু মোছে না। পঠিত চিহ্ন শুধু এই ডিভাইসে প্রতি ইনবক্স ঠিকানা অনুযায়ী থাকে। সন্দেহজনক ইমেইলের সতর্কতা, কোড শনাক্তকরণ ও OTP সেন্টার আপনার ডিভাইসেই চলে। ব্রাউজার নোটিফিকেশন শুধু TachiMail-এর ট্যাব খোলা থাকলে কাজ করে। মতামত পেজ ও ডায়াগনস্টিকস বাটন আপনার ডিভাইসেই লেখা তৈরি করে; আপনি ইমেইল অ্যাপ থেকে না পাঠালে কিছু যায় না, আর ডায়াগনস্টিকসে মেসেজের লেখা, কোড বা পূর্ণ ঠিকানা থাকে না।'])
}catch(e){}

/* ---------- wiring ---------- */
function renderAll(){try{renderDash();renderOtp();renderHelp();renderFb();renderNew();tourRender();suspRender()}catch(e){}}
const _al=applyLang;applyLang=function(){_al();renderAll()};
addEventListener('hashchange',()=>{const h=location.hash;if(h==='#/dashboard')renderDash();else if(h==='#/otp')renderOtp();else if(h==='#/help'){hs={node:'start',stack:[]};diagShown=false;renderHelp()}});
['tm:session-start','tm:session-end','tm:prefs'].forEach(ev=>tmOn(ev,()=>{if(ev!=='tm:prefs')provChk=null;if(pg('dash').classList.contains('on'))renderDash();if(pg('otp').classList.contains('on'))renderOtp()}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&pg('dash').classList.contains('on'))renderDash()});
window.tmDiag=diag;
})();

/* ===== Home: developer section + scroll animation system ===== */
(function(){
const addT=(k,en,bn)=>{L.en[k]=en;L.bn[k]=bn};
 /* add reveal classes to home pieces so every section animates in as it is scrolled to */
 function prep(){
  const H=document.getElementById('p-home');if(!H)return;
  const add=(sel,cls)=>H.querySelectorAll(sel).forEach((e,i)=>{if(!e.classList.contains('rv'))e.classList.add('rv');if(cls)e.classList.add(cls)});
  add('.hs-head');add('.why-feature','rv-l');add('.why-list li','rv-r');add('.priv-points li','rv-z');add('.priv-note','rv-b');
  add('#reviewCards > *','rv-z');add('#faqPreview > *','rv-b');add('.fcta','rv-z');add('.trust li','rv-z');
 }
 function prepAll(){prep()}
 const _a2=applyLang;applyLang=function(){_a2();prepAll();observe()};
 addEventListener('hashchange',()=>{prep();observe()});
 /* clear stagger delay after reveal so hover effects are not delayed */
 document.addEventListener('transitionend',e=>{const n=e.target;if(n&&n.classList&&n.classList.contains('rv')&&n.classList.contains('in'))n.style.transitionDelay=''});
 /* scroll progress bar */
 const bar=document.createElement('div');bar.id='tmScroll';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
 let tk=false;const upd=()=>{tk=false;const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?Math.min(1,scrollY/m):0)+')'};
 addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);
})();

/* ===== Home: Developer story — "The Human Behind the Code" ===== */
(function(){
'use strict';
const B=(en,bn)=>({en,bn});
/* ------------------------------------------------------------------
   EDIT HERE. All copy, projects, milestones, status items, diary
   entries and image paths live in this one object.
   Images: the three photos are embedded in this file as data URIs so
   the page stays a single file. To use your own files instead, set
   `src` to a path such as 'assets/developer/developer-portrait.webp'.
   Signature: set images.signature.src to your real signature (a
   transparent PNG/SVG). Until then a clear placeholder is shown.
   Diary: add real notes to `diary` ({title,date?,text,image?}).
------------------------------------------------------------------- */
const TM_DEV={
 name:'Tachin Ahmed',alias:'Freelancer Tachin',
 role:B('Founder · Developer · Digital Creator','ফাউন্ডার · ডেভেলপার · ডিজিটাল ক্রিয়েটর'),
 location:B('Dhamrai, Dhaka, Bangladesh','ধামরাই, ঢাকা, বাংলাদেশ'),
 images:{
  portrait:{src:'/assets/img/1550af5bce.webp',alt:B('Portrait of Tachin Ahmed, creator of TachiMail','তাচিন আহমেদের পোর্ট্রেট, TachiMail-এর নির্মাতা')},
  working:{src:'/assets/img/5dfd7ca7f2.webp',alt:B('A working session at a table with a laptop and a camera','ল্যাপটপ ও ক্যামেরাসহ টেবিলে একটি কাজের মুহূর্ত')},
  coding:{src:'/assets/img/18ddf43b8a.webp',alt:B('A coding moment: code open on a monitor, a keyboard and a notebook','একটি কোডিং মুহূর্ত: মনিটরে কোড, কিবোর্ড ও নোটবুক')},
  signature:{src:'',alt:B('Tachin Ahmed’s personal signature','তাচিন আহমেদের নিজের স্বাক্ষর')}
 },
 ui:{
  label:B('BEHIND TACHIMAIL','BEHIND TACHIMAIL'),
  title:B('The Human Behind the Code','কোডের পেছনের মানুষটি'),
  tagline:B('Every product has a story. This one has mine.','প্রতিটি প্রোডাক্টের একটা গল্প থাকে। এটার গল্পটা আমার।'),
  journey:B('The Journey','যাত্রাপথ'),why:B('Why I Build','কেন আমি বানাই'),behind:B('Behind the Screen','পর্দার আড়ালে'),
  making:B('The Making of TachiMail','TachiMail তৈরির গল্প'),projects:B('Projects','প্রজেক্ট'),
  status:B('What is built, and what is not','কী তৈরি হয়েছে, আর কী হয়নি'),
  terminal:B('Ask the terminal','টার্মিনালকে জিজ্ঞেস করুন'),diary:B('Developer’s Notes','ডেভেলপারের নোট'),
  placeholder:B('Photo placeholder','ছবির জায়গা'),
  sigPh:B('Signature will appear here','এখানে স্বাক্ষর বসবে'),
  workCap:B('A working session','একটি কাজের মুহূর্ত'),codeCap:B('A coding moment','একটি কোডিং মুহূর্ত'),
  c2pCap:B('The code is only part of it. Design, testing and many fixes sit between the idea and the interface. (Illustration only.)','কোড শুধু একটা অংশ। আইডিয়া আর ইন্টারফেসের মাঝে থাকে ডিজাইন, টেস্টিং আর অসংখ্য সংশোধন। (শুধু চিত্র।)'),
  diaryEmpty:B('Development notes will appear here.','ডেভেলপমেন্ট নোট এখানে দেখা যাবে।'),
  diaryOpen:B('Open the notes','নোটগুলো খুলুন'),
  termHint:B('A safe, simulated terminal. It only answers a few fixed commands.','এটি একটি নিরাপদ, নকল টার্মিনাল। শুধু কয়েকটি নির্দিষ্ট কমান্ডের উত্তর দেয়।'),
  termIn:B('Command','কমান্ড'),skip:B('Skip typing','টাইপিং বাদ দিন'),
  termHello:B('Type "help" to see the commands.','কমান্ড দেখতে "help" লিখুন।'),
  unknown:B('Command not found: "{c}". Type "help" to see what I can do.','কমান্ড পাওয়া যায়নি: "{c}"। কী কী পারি দেখতে "help" লিখুন।'),
  built:B('Built','তৈরি হয়েছে'),dev:B('In development','তৈরি হচ্ছে'),plan:B('Planned','পরিকল্পনায়'),
  closeLine:B('Built with curiosity, patience, and a vision for what’s next.','কৌতূহল, ধৈর্য আর আগামীর স্বপ্ন নিয়ে বানানো।'),
  closeMsg:B('This is still a work in progress—and so am I. I’m learning, building, and moving forward one step at a time.','এটা এখনো তৈরির পথে—আমিও তাই। আমি শিখছি, বানাচ্ছি এবং একটু একটু করে এগিয়ে যাচ্ছি।'),
  more:B('Full profile','পূর্ণ প্রোফাইল')
 },
 intro:B('I’m Tachin Ahmed, known online as Freelancer Tachin. I enjoy turning ideas into digital experiences—whether it’s a brand, a learning platform, or a product built with code. TachiMail is one of those ideas: a project shaped by curiosity, experimentation, and the desire to build something useful.','আমি তাচিন আহমেদ, অনলাইনে পরিচিত Freelancer Tachin নামে। আইডিয়াকে ডিজিটাল অভিজ্ঞতায় রূপ দিতে আমার ভালো লাগে—সেটা ব্র্যান্ড হোক, লার্নিং প্ল্যাটফর্ম হোক বা কোডে বানানো কোনো প্রোডাক্ট। TachiMail তেমনই একটি আইডিয়া: কৌতূহল, পরীক্ষা-নিরীক্ষা আর কাজে লাগে এমন কিছু বানানোর ইচ্ছা থেকে গড়ে ওঠা একটি প্রজেক্ট।'),
 chips:[B('Digital marketing','ডিজিটাল মার্কেটিং'),B('Branding','ব্র্যান্ডিং'),B('Education','শিক্ষা'),B('Software experiments','সফটওয়্যার পরীক্ষা-নিরীক্ষা')],
 why:[B('I believe the best way to learn is to build, test, make mistakes, and improve. Every project teaches me something new—not only about technology, but also about people, design, and the responsibility that comes with creating a product.','আমি বিশ্বাস করি শেখার সেরা উপায় হলো বানানো, পরীক্ষা করা, ভুল করা আর শুধরে নেওয়া। প্রতিটি প্রজেক্ট আমাকে নতুন কিছু শেখায়—শুধু প্রযুক্তি নয়, মানুষ, ডিজাইন আর প্রোডাক্ট বানানোর দায়িত্ব সম্পর্কেও।'),
  B('I use AI coding tools as assistants, while the product and design decisions are mine to make.','আমি AI কোডিং টুল সহকারী হিসেবে ব্যবহার করি; প্রোডাক্ট ও ডিজাইনের সিদ্ধান্ত নিই আমি নিজে।')],
 behind:B('Behind every release there is ordinary, unglamorous work: planning what to build, designing the interface, writing the code, testing it, finding what breaks, fixing it, and trying again. Most of that work never shows on the screen.','প্রতিটি আপডেটের পেছনে থাকে সাধারণ, চমকহীন কাজ: কী বানাব তার পরিকল্পনা, ইন্টারফেস ডিজাইন, কোড লেখা, টেস্ট করা, কী ভাঙছে খুঁজে বের করা, ঠিক করা, আবার চেষ্টা করা। এই কাজের বেশিরভাগই পর্দায় দেখা যায় না।'),
 making:B('TachiMail started as an idea and a simple web implementation. As the project grew, so did the questions: how can it become more useful, more reliable, more secure, and easier to use? The journey is still in progress, and every improvement is another step toward the vision.','TachiMail শুরু হয়েছিল একটি আইডিয়া আর একটি সাধারণ ওয়েব ইমপ্লিমেন্টেশন থেকে। প্রজেক্ট বড় হওয়ার সাথে প্রশ্নও বেড়েছে: কীভাবে এটি আরও কাজের, আরও নির্ভরযোগ্য, আরও নিরাপদ আর ব্যবহার করা আরও সহজ হবে? যাত্রা এখনো চলছে, আর প্রতিটি উন্নতি স্বপ্নের দিকে আরেকটি ধাপ।'),
 timeline:[
  {k:B('The Idea','আইডিয়া'),t:B('TachiMail started as an idea: a simple, honest temporary inbox that people can actually use.','TachiMail শুরু হয়েছিল একটি আইডিয়া থেকে: সহজ, সৎ একটি অস্থায়ী ইনবক্স, যা মানুষ সত্যিই ব্যবহার করতে পারে।')},
  {k:B('First Build','প্রথম বিল্ড'),t:B('A first working version as a simple web page: create an address, receive a message, read it.','একটি সাধারণ ওয়েব পেজে প্রথম কাজ-করা সংস্করণ: ঠিকানা বানানো, মেসেজ পাওয়া, পড়া।')},
  {k:B('Learning & Iteration','শেখা ও উন্নতি'),t:B('Testing, finding what broke, fixing it and improving. Search, a safer reader, code detection and privacy tools were added along the way.','টেস্ট করা, কী ভেঙেছে খুঁজে ঠিক করা আর উন্নত করা। পথে সার্চ, আরও নিরাপদ রিডার, কোড শনাক্তকরণ আর প্রাইভেসি টুল যোগ হয়েছে।')},
  {k:B('Today','আজ'),t:B('TachiMail works today with several mail services behind it, in Bangla and English. It is still a work in progress.','আজ TachiMail একাধিক মেইল সার্ভিসের সাহায্যে বাংলা ও ইংরেজিতে কাজ করে। এটি এখনো তৈরির পথে।')},
  {k:B('What’s Next','এরপর কী'),t:B('Ideas on the list: custom usernames, aliases, forwarding, an API and more. None of these are live yet.','তালিকায় থাকা আইডিয়া: কাস্টম ইউজারনেম, অ্যালিয়াস, ফরওয়ার্ডিং, API আরও অনেক কিছু। এগুলোর কোনোটিই এখনো চালু নেই।')}],
 projects:[
  {n:'VintoxBd IT Institute',d:B('An online-first IT learning initiative focused on practical learning, courses, student support and digital skills.','প্র্যাকটিক্যাল শেখা, কোর্স, শিক্ষার্থী সহায়তা ও ডিজিটাল স্কিলে জোর দেওয়া একটি অনলাইন-ফার্স্ট আইটি লার্নিং উদ্যোগ।')},
  {n:'Vintorex Shop.bd',d:B('An online business and brand.','একটি অনলাইন ব্যবসা ও ব্র্যান্ড।')},
  {n:'TachiMail',d:B('An email-focused product, growing from a simple web page toward a more capable, secure and useful tool.','ইমেইল-কেন্দ্রিক একটি প্রোডাক্ট, যা সাধারণ ওয়েব পেজ থেকে আরও সক্ষম, নিরাপদ ও কাজের টুলের দিকে এগোচ্ছে।')},
  {n:'TachiNick',d:B('A username and nickname related digital project.','ইউজারনেম ও নিকনেম সম্পর্কিত একটি ডিজিটাল প্রজেক্ট।')},
  {n:'Vintox',d:B('The broader creative and agency direction for digital services and client work.','ডিজিটাল সার্ভিস ও ক্লায়েন্ট কাজের জন্য বৃহত্তর ক্রিয়েটিভ ও এজেন্সি দিক।')},
  {n:'SAFORA Travel & Tourism',d:B('A client project. The Vintox team helps with brand and social media presence. Professional work, not a company owned by Tachin.','একটি ক্লায়েন্ট প্রজেক্ট। Vintox টিম ব্র্যান্ড ও সোশ্যাল মিডিয়া উপস্থিতিতে সাহায্য করছে। এটি পেশাদার কাজ, তাচিনের নিজের কোম্পানি নয়।')}],
 /* status: 'built' | 'dev' | 'plan'. Only mark "built" what is live in the code today. */
 status:[
  {s:'built',t:B('Temporary inbox with automatic fallback across three mail services','তিনটি মেইল সার্ভিসের মধ্যে স্বয়ংক্রিয় ফলব্যাকসহ অস্থায়ী ইনবক্স')},
  {s:'built',t:B('OTP and verification-link detection, with an OTP Center','OTP ও ভেরিফিকেশন-লিংক শনাক্তকরণ, সাথে OTP সেন্টার')},
  {s:'built',t:B('Safer email reader: sandboxed, remote images blocked by default','আরও নিরাপদ ইমেইল রিডার: স্যান্ডবক্সে চলে, রিমোট ছবি ডিফল্টে বন্ধ')},
  {s:'built',t:B('Privacy Dashboard and one-click clearing of local data','প্রাইভেসি ড্যাশবোর্ড এবং এক ক্লিকে লোকাল ডেটা মুছে ফেলা')},
  {s:'built',t:B('QR code to move your address to another device (it shares the address; messages stay in this browser)','ঠিকানা অন্য ডিভাইসে নেওয়ার QR কোড (এটি ঠিকানা শেয়ার করে; মেসেজ এই ব্রাউজারেই থাকে)')},
  {s:'built',t:B('Bangla and English interface','বাংলা ও ইংরেজি ইন্টারফেস')},
  {s:'plan',t:B('Custom usernames or domains','কাস্টম ইউজারনেম বা ডোমেইন')},
  {s:'plan',t:B('Multiple inboxes and aliases','একাধিক ইনবক্স ও অ্যালিয়াস')},
  {s:'plan',t:B('Forwarding','ফরওয়ার্ডিং')},
  {s:'plan',t:B('Developer API and webhooks','ডেভেলপার API ও ওয়েবহুক')},
  {s:'plan',t:B('Email testing utilities','ইমেইল টেস্টিং টুল')},
  {s:'plan',t:B('Reading the same inbox on another device','একই ইনবক্স অন্য ডিভাইসে পড়া')},
  {s:'plan',t:B('More secure backend and session handling','আরও নিরাপদ ব্যাকএন্ড ও সেশন ব্যবস্থাপনা')}],
 diary:[] /* e.g. {title:'...',date:'2026-11-10',text:'...',image:'assets/developer/note-1.webp'} — real notes only */
};
window.TM_DEV=TM_DEV;

const g=o=>(o&&(o[lang]||o.en))||'';
const reduced=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const sec=document.getElementById('developer');if(!sec)return;
sec.className='sx devstory';sec.setAttribute('aria-labelledby','dsT');

/* ---------- terminal (simulated: a fixed lookup table, never evaluates input) ---------- */
function termText(cmd){const D=TM_DEV,L2=n=>g(n);
 switch(cmd){
  case 'help':return ['Commands:','  help       list the commands','  about      who is behind TachiMail','  journey    the short story so far','  projects   projects I am part of','  tachimail  what it is, and its status','  clear      clear the screen'].join('\n');
  case 'about':return D.name+' ("'+D.alias+'")\n'+L2(D.role)+'\n'+L2(D.location)+'\n\n'+L2(D.intro);
  case 'journey':return D.timeline.map((m,i)=>(i+1)+'. '+L2(m.k)+' — '+L2(m.t)).join('\n');
  case 'projects':return D.projects.map(p=>'• '+p.n+' — '+L2(p.d)).join('\n');
  case 'tachimail':{const by=s=>D.status.filter(x=>x.s===s).map(x=>'  - '+L2(x.t)).join('\n'),parts=[L2(D.making)];
   ['built','dev','plan'].forEach(s=>{const b=by(s);if(b)parts.push('\n['+L2(D.ui[s]).toUpperCase()+']\n'+b)});return parts.join('\n')}
 }return null}
const CMDS=['help','about','journey','projects','tachimail','clear'];
const T={out:null,sr:null,typing:null,skip:false,hist:[],hi:-1,greeted:false};
function typeInto(el,text,done){
 if(reduced()||text.length<2){el.textContent=text;done&&done();return}
 let i=0;T.skip=false;const sk=sec.querySelector('.ds-skip');if(sk)sk.hidden=false;
 const step=()=>{ if(T.skip||i>=text.length){el.textContent=text;T.typing=null;if(sk)sk.hidden=true;T.out.scrollTop=T.out.scrollHeight;done&&done();return}
  i=Math.min(text.length,i+3);el.textContent=text.slice(0,i);T.out.scrollTop=T.out.scrollHeight;T.typing=setTimeout(step,12)};
 step()}
function runCmd(raw){
 if(T.typing){T.skip=true;clearTimeout(T.typing);T.typing=null}
 const c=String(raw||'').trim().toLowerCase().slice(0,40);if(!c)return;
 T.hist.push(c);T.hi=T.hist.length;
 const line=document.createElement('div');line.innerHTML='<span class="cmd">$ </span>';line.appendChild(document.createTextNode(String(raw).trim().slice(0,40)));T.out.appendChild(line);
 if(c==='clear'){T.out.textContent='';T.sr.textContent='';return}
 const res=Object.prototype.hasOwnProperty.call({help:1,about:1,journey:1,projects:1,tachimail:1},c)?termText(c):null;
 const o=document.createElement('div');T.out.appendChild(o);
 const text=res!==null?res:g(TM_DEV.ui.unknown).replace('{c}',String(raw).trim().slice(0,40));
 typeInto(o,text,()=>{T.sr.textContent=text});T.out.scrollTop=T.out.scrollHeight}

/* ---------- render ---------- */
const imgBlock=(k,cls,cap)=>{const im=TM_DEV.images[k];
 if(im&&im.src)return '<div class="ds-figwrap" data-io><figure class="ds-fig ds-reveal"><img data-src="'+esc(im.src)+'" alt="'+esc(g(im.alt))+'" width="960" height="720" loading="lazy" decoding="async">'+(cap?'<figcaption>'+esc(cap)+'</figcaption>':'')+'</figure></div>';
 return '<div class="ds-ph" role="img" aria-label="'+esc(g(im&&im.alt))+'">'+esc(g(TM_DEV.ui.placeholder))+'</div>'};
function projectIcon(name){
 const paths={
  'VintoxBd IT Institute':'<path d="M3 9 12 4l9 5-9 5-9-5Z"/><path d="M7 11v5c3 2 7 2 10 0v-5M21 9v6"/>',
  'Vintorex Shop.bd':'<path d="M4 8h16l-1 12H5L4 8Z"/><path d="M8 8a4 4 0 0 1 8 0M3 8h18"/>',
  'TachiMail':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  'TachiNick':'<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
  'Vintox':'<path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>',
  'SAFORA Travel & Tourism':'<path d="M3 11 21 4l-7 17-3-7-8-3Z"/><path d="m11 14 5-5"/>'
 };
 return '<span class="ds-proj-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>')+'</svg></span>';
}
function render(){
 const D=TM_DEV,U=D.ui;
 const portrait='<div class="ds-photo-wrap">'+(D.images.portrait&&D.images.portrait.src?'<img class="ds-photo" data-src="'+esc(D.images.portrait.src)+'" alt="'+esc(g(D.images.portrait.alt))+'" width="640" height="800" loading="lazy" decoding="async">':'<div class="ds-ph" role="img" aria-label="'+esc(g(D.images.portrait&&D.images.portrait.alt))+'">'+esc(g(U.placeholder))+'</div>')+'</div>';
 const sig=D.images.signature&&D.images.signature.src?'<img class="ds-sign" data-src="'+esc(D.images.signature.src)+'" alt="'+esc(g(D.images.signature.alt))+'" width="240" height="80" loading="lazy" decoding="async">':'<div class="ds-sign-ph" role="img" aria-label="'+esc(g(D.images.signature.alt))+'">'+esc(g(U.sigPh))+'</div>';
 sec.innerHTML=
 '<div class="ds-sec ds-intro">'+
  '<div class="ds-card rv rv-z"><div class="ds-card-in" id="dsCard">'+portrait+'<div class="ds-card-cap"><b>'+esc(D.name)+'</b><span>'+esc(g(D.role))+'</span></div></div></div>'+
  '<div class="rv"><p class="ds-label">'+esc(g(U.label))+'</p><h2 class="ds-h2" id="dsT">'+esc(g(U.title))+'</h2><p class="ds-tag">'+esc(g(U.tagline))+'</p>'+
  '<p class="ds-p" style="margin-top:20px">'+esc(g(D.intro))+'</p>'+
  '<div class="ds-chips"><span>'+esc(D.alias)+'</span><span>'+esc(g(D.location))+'</span>'+D.chips.map(c=>'<span>'+esc(g(c))+'</span>').join('')+'</div>'+
  '<div class="xact" style="margin-top:20px"><a class="btn p" href="/about/">'+esc(g(U.more))+'</a></div></div></div>'+
 '<div class="ds-sec" aria-labelledby="dsJ"><div class="rv"><h3 class="ds-h3" id="dsJ">'+esc(g(U.journey))+'</h3></div><ol class="ds-tl" id="dsTl" style="list-style:none;margin-left:0">'+
  D.timeline.map(m=>'<li class="ds-ms rv"><h4>'+esc(g(m.k))+'</h4><p>'+esc(g(m.t))+'</p></li>').join('')+'</ol></div>'+
 '<div class="ds-sec" aria-labelledby="dsW"><div class="rv"><h3 class="ds-h3" id="dsW">'+esc(g(U.why))+'</h3>'+D.why.map(p=>'<p class="ds-p">'+esc(g(p))+'</p>').join('')+'</div>'+
  '</div>'+
 '<div class="ds-sec ds-row" aria-labelledby="dsB"><div class="ds-row-t rv"><h3 class="ds-h3" id="dsB">'+esc(g(U.behind))+'</h3><p class="ds-p">'+esc(g(D.behind))+'</p></div>'+imgBlock('working','',g(U.workCap))+'</div>'+
 '<div class="ds-sec ds-row rev" aria-labelledby="dsM"><div class="ds-row-t rv"><h3 class="ds-h3" id="dsM">'+esc(g(U.making))+'</h3><p class="ds-p">'+esc(g(D.making))+'</p></div>'+imgBlock('coding','',g(U.codeCap))+'</div>'+
 '<div class="ds-sec" aria-labelledby="dsStatus"><div class="rv"><h3 class="ds-h3" id="dsStatus">'+esc(g(U.status))+'</h3></div><ul class="ds-st">'+D.status.map(s=>'<li class="rv"><span class="ds-badge '+esc(s.s)+'">'+esc(g(U[s.s]))+'</span><span>'+esc(g(s.t))+'</span></li>').join('')+'</ul></div>'+
 (D.diary.length?'<div class="ds-sec" aria-labelledby="dsD"><div class="rv"><h3 class="ds-h3" id="dsD">'+esc(g(U.diary))+'</h3></div><details class="ds-diary"><summary>'+esc(g(U.diaryOpen))+'</summary>'+D.diary.map(e=>'<div class="ds-entry"><h4>'+esc(e.title||'')+'</h4>'+(e.date?'<small>'+esc(e.date)+'</small>':'')+'<p class="ds-p" style="margin:6px 0 0">'+esc(e.text||'')+'</p>'+(e.image?'<img data-src="'+esc(e.image)+'" alt="" loading="lazy" decoding="async">':'')+'</div>').join('')+'</details></div>':'')+
 '<div class="ds-sec ds-close rv"><p class="ds-p" style="margin-inline:auto;color:var(--ds-ink)">'+esc(g(U.closeMsg))+'</p>'+sig+'<p class="ds-name">— '+esc(D.name)+'</p><p class="ds-line">'+esc(g(U.closeLine))+'</p></div>';
 lazy();observeIO();scheduleTimelineUpdate();
 try{observe()}catch(e){}
}
function buildTerm(){const w=document.createElement('div');w.className='ds-term';w.setAttribute('role','group');
 w.innerHTML='<div class="ds-term-bar"><i></i><i></i><i></i><span>tachin@tachimail ~ (simulated)</span></div><div class="ds-term-out" tabindex="0"></div><div class="sr-only" role="status" aria-live="polite"></div><form class="ds-term-in" autocomplete="off"><span aria-hidden="true">$</span><label class="sr-only" for="dsCmd"></label><input id="dsCmd" type="text" maxlength="40" autocapitalize="off" autocorrect="off" spellcheck="false"></form><div class="ds-term-btns">'+CMDS.map(c=>'<button type="button" data-c="'+c+'">'+c+'</button>').join('')+'<button type="button" class="ds-skip" hidden></button></div>';
 T.out=w.querySelector('.ds-term-out');T.sr=w.querySelector('[role=status]');
 const inp=w.querySelector('input');
 w.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const v=inp.value;inp.value='';runCmd(v)});
 inp.addEventListener('keydown',e=>{if(e.key==='ArrowUp'&&T.hist.length){e.preventDefault();T.hi=Math.max(0,T.hi-1);inp.value=T.hist[T.hi]||''}else if(e.key==='ArrowDown'&&T.hist.length){e.preventDefault();T.hi=Math.min(T.hist.length,T.hi+1);inp.value=T.hist[T.hi]||''}});
 w.querySelector('.ds-term-btns').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('ds-skip')){T.skip=true;return}runCmd(b.dataset.c);inp.focus()});
 T.out.textContent=g(TM_DEV.ui.termHello);T.greeted=true;relabelTerm(w);return w}
function relabelTerm(w){w=w||sec.querySelector('.ds-term');if(!w)return;
 w.setAttribute('aria-label',g(TM_DEV.ui.terminal));w.querySelector('label').textContent=g(TM_DEV.ui.termIn);w.querySelector('input').placeholder=g(TM_DEV.ui.termIn);w.querySelector('.ds-skip').textContent=g(TM_DEV.ui.skip)}

/* ---------- lazy images + reveal observers ---------- */
function lazy(){const imgs=[].slice.call(sec.querySelectorAll('img[data-src]'));
 const load=i=>{if(i.dataset.src){i.src=i.dataset.src;i.removeAttribute('data-src')}};
 if(!('IntersectionObserver' in window)){imgs.forEach(load);return}
 /* observe an unclipped ancestor (the reveal effect clips the figure itself, which would hide it from the observer) */
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll?e.target.querySelectorAll('img[data-src]').forEach(load):load(e.target);if(e.target.matches&&e.target.matches('img'))load(e.target);io.unobserve(e.target)}}),{rootMargin:'500px 0px'});
 const seen=new Set();imgs.forEach(i=>{const t=i.closest('[data-io]')||i;if(!seen.has(t)){seen.add(t);io.observe(t)}})}
function observeIO(){const els=[].slice.call(sec.querySelectorAll('[data-io]'));
 if(!('IntersectionObserver' in window)||reduced()){els.forEach(e=>e.classList.add('in'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});els.forEach(e=>io.observe(e))}

/* ---------- scroll: reliable timeline progress (no portrait/card tilt) ---------- */
let timelineFrame=0;
function updateTimeline(){
 const tl=document.getElementById('dsTl');
 if(!tl)return;
 const milestones=[].slice.call(tl.querySelectorAll('.ds-ms'));
 if(reduced()){
  tl.style.setProperty('--tl','1');
  milestones.forEach(m=>m.classList.add('hit'));
  return;
 }
 const rect=tl.getBoundingClientRect();
 const lineStart=rect.top+6;
 const lineEnd=Math.max(lineStart+1,rect.bottom-6);
 const marker=innerHeight*.62;
 const progress=Math.max(0,Math.min(1,(marker-lineStart)/(lineEnd-lineStart)));
 tl.style.setProperty('--tl',progress.toFixed(4));
 milestones.forEach(m=>{
  const itemTop=m.getBoundingClientRect().top+14;
  m.classList.toggle('hit',itemTop<=marker);
 });
}
function scheduleTimelineUpdate(){
 if(timelineFrame)return;
 timelineFrame=requestAnimationFrame(()=>{timelineFrame=0;updateTimeline()});
}
/* Run immediately and keep it in sync after scrolling, resizing, image loading,
   or any content-height change. This avoids stale measurements during smooth scroll. */
scheduleTimelineUpdate();
addEventListener('scroll',scheduleTimelineUpdate,{passive:true});
addEventListener('resize',scheduleTimelineUpdate,{passive:true});
addEventListener('load',scheduleTimelineUpdate,{once:true});
if('ResizeObserver' in window){
 const timelineResizeObserver=new ResizeObserver(scheduleTimelineUpdate);
 timelineResizeObserver.observe(sec);
 const timelineNode=document.getElementById('dsTl');
 if(timelineNode)timelineResizeObserver.observe(timelineNode);
}

const _a5=applyLang;applyLang=function(){_a5();render()};
})();

/* ===== Bug-fix pass: body search engine, QR image share ===== */
(function(){
const addT=(k,en,bn)=>{L.en[k]=en;L.bn[k]=bn};
addT('x_srch_run','Searching message text… {n} of {m}','মেসেজের লেখায় খোঁজা হচ্ছে… {m}টির মধ্যে {n}টি');
addT('x_srch_fail','Could not check {n} message(s)','{n}টি মেসেজ যাচাই করা যায়নি');
addT('x_qr_share_img','Share QR image','QR ছবি শেয়ার করুন');
addT('x_qr_note_img','The QR code contains only the address. Share sends the QR image. Messages can be read only in this browser.','QR কোডে শুধু ঠিকানা আছে। শেয়ার করলে QR ছবি পাঠানো হয়। মেসেজ শুধু এই ব্রাউজারেই পড়া যায়।');
addT('x_qr_note_txt','The QR code contains only the address. This browser cannot share images here, so Share sends the address as text. Messages can be read only in this browser.','QR কোডে শুধু ঠিকানা আছে। এই ব্রাউজার এখানে ছবি শেয়ার করতে পারে না, তাই শেয়ার করলে ঠিকানা টেক্সট হিসেবে যায়। মেসেজ শুধু এই ব্রাউজারেই পড়া যায়।');
addT('qr_note','The QR code contains only the address. Messages can be read only in this browser.','QR কোডে শুধু ঠিকানা আছে। মেসেজ শুধু এই ব্রাউজারেই পড়া যায়।');
addT('x_confdel_local','Remove this inbox from this browser? Its messages are not deleted at the mail provider; they stay there until the provider removes them.','এই ব্রাউজার থেকে ইনবক্সটি সরাবেন? মেইল প্রোভাইডারের কাছ থেকে মেসেজ মোছা হবে না; প্রোভাইডার না সরানো পর্যন্ত সেখানে থাকবে।');
addT('x_qr_textfb','Image sharing was not available, so the address is shared as text.','ছবি শেয়ার করা যায়নি, তাই ঠিকানা টেক্সট হিসেবে শেয়ার করা হচ্ছে।');
addT('x_qr_fail_share','Sharing did not work. The address was copied instead.','শেয়ার কাজ করেনি। এর বদলে ঠিকানা কপি করা হয়েছে।');

/* ---------- share one fetch between reader, analysis and search ---------- */
const _ff=fetchFull,inflight=new Map(),fullCache=new Map(),FULL_MAX=60;
tmOn('tm:session-end',()=>{fullCache.clear();inflight.clear()});
const bodyText=f=>(f.text||htmlToText(f.html||'').text||'').slice(0,30000).toLowerCase();
fetchFull=function(id,signal){
 const addr=S&&S.address,key=addr+'|'+id,ab=()=>{const e=new Error('Aborted');e.name='AbortError';return e};
 const remember=f=>{if(S&&S.address===addr){bodyIndex.set(String(id),bodyText(f));if(JSON.stringify(f).length<400000){fullCache.set(key,f);if(fullCache.size>FULL_MAX)fullCache.delete(fullCache.keys().next().value)}}return f};
 const run=sg=>{const p=_ff(id,sg).then(remember).finally(()=>{if(inflight.get(key)===p)inflight.delete(key)});inflight.set(key,p);return p};
 if(fullCache.has(key))return Promise.resolve(fullCache.get(key));   /* messages never change: no second request */
 const pr=inflight.get(key);
 if(!signal){                                            /* reader / analysis: share an in-flight fetch; if that one was cancelled by a search, fetch again once */
  if(!pr)return run();
  return pr.catch(e=>{if(e&&e.name==='AbortError'&&!inflight.get(key))return run();throw e})}
 if(!pr)return run(signal);                              /* search: a real request that can be aborted */
 return new Promise((res,rej)=>{                         /* already being fetched: wait for it instead of sending a duplicate */
  if(signal.aborted)return rej(ab());const on=()=>rej(ab());signal.addEventListener('abort',on,{once:true});
  pr.then(v=>{signal.removeEventListener('abort',on);res(v)},e=>{signal.removeEventListener('abort',on);rej(e)})})};

/* ---------- body search ---------- */
const SRCH={conc:3,debounce:400,min:3,maxBody:30000};
let sCtl=null,sFail=new Set(),sTimer=null,lastRender=0,rTimer=null;
window.tmSearchNote='';
const note=s=>{window.tmSearchNote=s;const c=$('sCount');if(c)render()};
function abortCur(){if(sCtl){try{sCtl.abort()}catch(e){}sCtl=null}}
function cancelSearch(){clearTimeout(sTimer);searchRun++;abortCur();if(window.tmSearchNote)note('')}
const metaHay=m=>[m.name,m.from,m.subject,m.intro].join(' ').toLowerCase();
function softRender(){const n=Date.now();if(n-lastRender>250){lastRender=n;render()}else if(!rTimer){rTimer=setTimeout(()=>{rTimer=null;lastRender=Date.now();render()},260)}}
async function bodySearch(q){
 const token=++searchRun;abortCur();
 const ctl=typeof AbortController==='function'?new AbortController():null;sCtl=ctl;
 const addr=S&&S.address,lq=q.toLowerCase();
 /* only messages that still need their text fetched: not cached, not already failed, and not already matched by sender/subject/preview */
 const todo=msgs.filter(m=>{const id=String(m.id);return !bodyIndex.has(id)&&!sFail.has(id)&&!metaHay(m).includes(lq)});
 if(!todo.length){note('');return}
 const total=todo.length;let idx=0,done=0,failed=0,streak=0;
 const worker=async()=>{
  while(idx<total){
   if(token!==searchRun)return;
   const m=todo[idx++],id=String(m.id);
   try{
    const f=await fetchFull(m.id,ctl&&ctl.signal);
    if(S&&S.address===addr){const txt=(f.text||htmlToText(f.html||'').text||'').slice(0,SRCH.maxBody);bodyIndex.set(id,txt.toLowerCase())}
    streak=0;
   }catch(e){
    if(token!==searchRun)return;           /* cancelled or superseded: not a failure */
    sFail.add(id);failed++;streak++;
    if(streak>=3||(e&&e.status===429))idx=total;   /* provider is struggling or rate-limiting: stop this run instead of hammering it */
   }
   done++;
   if(token===searchRun){note(tmFmt('x_srch_run',{n:done,m:total}));softRender()}
  }};
 await Promise.all(Array.from({length:Math.min(SRCH.conc,total)},worker));
 if(token===searchRun){sCtl=null;note(failed?tmFmt('x_srch_fail',{n:failed}):'');render()}
}
$('inboxSearch').addEventListener('input',()=>{
 clearTimeout(sTimer);const q=$('inboxSearch').value.trim();
 if(q.length<SRCH.min){cancelSearch();return}
 searchRun++;abortCur();                      /* invalidate older work immediately, start new work after the pause */
 sTimer=setTimeout(()=>bodySearch(q),SRCH.debounce)});
$('sClear').addEventListener('click',()=>{cancelSearch();sFail.clear()});
tmOn('tm:session-end',()=>{cancelSearch();sFail.clear()});
tmOn('tm:mail-new',()=>{const q=$('inboxSearch').value.trim();if(q.length>=SRCH.min){clearTimeout(sTimer);sTimer=setTimeout(()=>bodySearch(q),SRCH.debounce)}});

/* ---------- QR image share ---------- */
function qrPngBlob(text){return new Promise(res=>{try{
 const g=TMQR(text),n=g.length,q=4,sc=10,sz=(n+q*2)*sc,cv=document.createElement('canvas');cv.width=cv.height=sz;
 const x=cv.getContext('2d');if(!x||typeof cv.toBlob!=='function')return res(null);
 x.fillStyle='#fff';x.fillRect(0,0,sz,sz);x.fillStyle='#000';
 for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(g[r][c])x.fillRect((c+q)*sc,(r+q)*sc,sc,sc);
 cv.toBlob(b=>res(b||null),'image/png')}catch(e){res(null)}})}
function canShareImg(){try{if(typeof navigator.share!=='function'||typeof navigator.canShare!=='function'||typeof File!=='function')return false;
 return !!navigator.canShare({files:[new File([new Blob(['x'])],'tachimail-qr.png',{type:'image/png'})]})}catch(e){return false}}
$('qrShare').onclick=async()=>{
 if(!S||qrLeft()<=0)return;const addr=S.address;let triedImg=false;
 try{
  if(canShareImg()){triedImg=true;const b=await qrPngBlob(addr);
   if(b){const f=new File([b],'tachimail-qr.png',{type:'image/png'});
    if(navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'TachiMail',text:addr});return}}}
 }catch(e){if(e&&e.name==='AbortError')return}
 try{
  if(typeof navigator.share==='function'){if(triedImg)toast(t('x_qr_textfb'));await navigator.share({text:addr});return}
 }catch(e){if(e&&e.name==='AbortError')return}
 copy(addr,t('x_qr_fail_share'))};
const _qrR=qrRender;qrRender=function(){_qrR();
 const img=canShareImg(),sp=$('qrShare').querySelector('span');
 if(sp)sp.textContent=t(img?'x_qr_share_img':'qr_share_a');
 const nt=$('qrNote');if(nt)nt.textContent=t(img?'x_qr_note_img':'x_qr_note_txt')};
const _al3=applyLang;applyLang=function(){_al3();if($('qrDlg').open)qrRender()};
})();

applyLang();route();icons();renderHomeReviews();restartHomeReviewTimer();
(function(){
 const forceHomeTop=()=>{
  try{
   window.scrollTo(0,0);
   document.documentElement.scrollTop=0;
   document.body.scrollTop=0;
  }catch(e){}
 };
 // Initial route and late browser layout/restoration can both affect scroll.
 forceHomeTop();
 requestAnimationFrame(forceHomeTop);
 addEventListener('pageshow',e=>{if(!e.persisted){forceHomeTop();requestAnimationFrame(forceHomeTop)}});
 addEventListener('load',()=>{forceHomeTop();requestAnimationFrame(forceHomeTop)},{once:true});
 // If a stale footer fragment was saved in the URL, it must not override Home on entry.
 if(location.hash==='#siteFooter'||location.hash==='#footer'){
  history.replaceState(null,'',location.pathname+location.search);
  try{route()}catch(e){}
  forceHomeTop();
 }
 window.__tmForceHomeTop=forceHomeTop;
})();
(function(){const s=store.get('tm_session',null);
 if(s&&s.address&&Number.isFinite(Number(s.expires))&&Number(s.expires)>Date.now()+5000){S=Object.assign({mode:'nz'},s);start();return}
 if(s&&s.address&&Number.isFinite(Number(s.expires))&&Number(s.expires)<=Date.now()+5000){store.set('tm_session',null);expiredState=true;$('addr').textContent=t('expired');$('exp').textContent='';status('');return}
 create()})();

;

(function(){
 const icons={
  spark:'<path d="m12 2 2.2 6.1L20 10l-5.8 2.2L12 18l-2.2-5.8L4 10l5.8-1.9L12 2Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L17 18l2-.8 0-1.2Z"/>',
  shop:'<path d="M4 8h16l-1 12H5L4 8Z"/><path d="M8 8a4 4 0 0 1 8 0M3 8h18"/>',
  resell:'<path d="M4 7h13l3 4-3 4H4"/><path d="m8 3-4 4 4 4M16 21l4-6-4-6"/>',
  school:'<path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M7 11v5c3 2 7 2 10 0v-5M21 9v6"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  pen:'<path d="m4 16-.8 4.8L8 20l11-11-4-4L4 16Z"/><path d="m13.5 6.5 4 4"/>',
  brain:'<path d="M9 4a3 3 0 0 0-5 2 3 3 0 0 0 0 5 3 3 0 0 0 2 5 3 3 0 0 0 5 2V5a3 3 0 0 0-2-1Z"/><path d="M15 4a3 3 0 0 1 5 2 3 3 0 0 1 0 5 3 3 0 0 1-2 5 3 3 0 0 1-5 2V5a3 3 0 0 1 2-1Z"/><path d="M7 8h2m-2 5h2m6-5h2m-2 5h2"/>',
  tools:'<path d="M14 7a5 5 0 0 0 6 6l-8 8-4-4 8-8a5 5 0 0 1-6-6l3 3 3-3  -2-2Z"/><path d="m4 4 5 5"/>',
  heart:'<path d="M20.8 8.8c0 5-8.8 11-8.8 11s-8.8-6-8.8-11A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.8 2.8Z"/>'
 };
 function hydrate(){
  document.querySelectorAll('[data-story-icon]').forEach(el=>{
   if(el.dataset.ready)return;
   const key=el.dataset.storyIcon;el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[key]||icons.spark)+'</svg>';el.dataset.ready='1';
  });
 }
 function progress(){
  const bar=document.getElementById('storyProgressBar'),page=document.getElementById('p-about');
  if(!bar||!page)return;
  const r=page.getBoundingClientRect(),total=page.scrollHeight-innerHeight;
  const passed=Math.max(0,Math.min(total,-r.top));
  bar.style.width=(total>0?passed/total*100:0)+'%';
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('.story-chapter-nav a,.story-scroll');
  if(a){const id=a.getAttribute('href');const target=id&&document.querySelector(id);if(target){e.preventDefault();target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}}
 });
 addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);
 const mo=new MutationObserver(()=>{hydrate();progress()});mo.observe(document.body,{subtree:true,childList:true});
 document.addEventListener('DOMContentLoaded',()=>{hydrate();progress()});hydrate();progress();
})();

;

(()=>{
const PROJECTS=[{"id": "panchom", "name": "পঞ্চম পৃষ্ঠা", "en": "Panchom Pata", "type": "Caption creation app", "status": "Project showcase · details supplied by owner", "desc": "A caption-writing companion designed to help people move from a blank text box to a ready-to-use social caption.", "story": "The idea begins with a familiar creator problem: knowing what to post, but not always knowing what to write. Panchom Pata is presented as a focused space for caption inspiration and generation.", "features": ["Caption generation for different content needs", "Category-based caption discovery", "A guided writing flow to help shape an idea", "Image-to-caption direction, where supported by the current build"], "stages": [["Idea", "Make caption writing easier for everyday creators."], ["Product structure", "Organise writing around discovery, guided creation and saved work."], ["Build & refine", "Improve the writing flow and make common actions easy to reach."]], "preview": "caption", "keywords": ["Bangla caption app", "AI caption generator", "social media caption maker", "image to caption", "content writing tool"], "url": "", "urlLabel": "", "logo": "/assets/img/44bf22c550.png"}, {"id": "tachimail", "name": "TachiMail", "en": "TachiMail", "type": "Temporary email app", "status": "Live project · features shown from current website build", "desc": "A temporary email experience built around quick inbox creation, OTP visibility and a bilingual interface.", "story": "TachiMail grew from a simple temporary-email page into a more complete web experience. The product direction focuses on making disposable email easier to use while keeping the inbox interface clear.", "features": ["Temporary inbox creation with mail-service fallback", "OTP and verification-link detection", "OTP Center and email reader", "Bangla and English interface", "Privacy controls and QR address sharing"], "stages": [["First version", "A simple temporary inbox experience."], ["Feature expansion", "Add mail-service integration, OTP detection and a clearer reader."], ["Current direction", "Improve usability, privacy explanations and cross-device workflows."]], "preview": "mail", "keywords": ["temporary email", "temp mail", "disposable email", "OTP inbox", "temporary mail Bangladesh"], "url": "#/home", "urlLabel": "Open TachiMail", "logo": "/assets/img/610c65429a.jpg"}, {"id": "tachinick", "name": "TachiNick", "en": "TachiNick", "type": "Name & identity toolkit", "status": "Live website", "desc": "A web toolkit for personalising names and digital identity with nickname and text-style utilities.", "story": "TachiNick is built around a simple idea: make it easier to create a name style that feels personal and ready to use across online profiles and communities.", "features": ["Nickname and name-style tools", "Fancy text and bio-oriented utilities", "Quick copy-and-use workflows", "A lightweight web experience"], "stages": [["Identity idea", "Help people express a name or profile in their own style."], ["Tool collection", "Bring related name and text utilities together."], ["Live web experience", "Make the tools directly accessible from the website."]], "preview": "nick", "keywords": ["nickname generator", "fancy text generator", "gaming name ideas", "bio text tools", "TachiNick"], "url": "https://tachinick-880ab.web.app/", "urlLabel": "Visit TachiNick", "logo": "/assets/img/a8ee3cd7ed.jpg"}, {"id": "callfind", "name": "CallFind", "en": "CallFind", "type": "Caller information concept", "status": "Concept · owner description", "desc": "A phone-number lookup concept intended to help users understand caller or business identity using appropriately sourced, public information.", "story": "CallFind is described by its owner as an app where a phone number can be used to look up related details. The public-facing story should emphasise transparency, lawful data sources and privacy—not promise access to private records.", "features": ["Phone-number search concept", "Caller or business identity context from permitted sources", "Clear source and confidence labels", "Privacy-aware handling of lookup requests"], "stages": [["Problem definition", "Make unfamiliar calls easier to understand."], ["Responsible scope", "Limit results to public, permitted and appropriately sourced information."], ["Product development", "Interface and data-source details to be confirmed before public claims."]], "preview": "call", "keywords": ["caller identification app", "phone number lookup", "business caller information", "CallFind app"], "url": "", "urlLabel": "", "logo": "/assets/img/ae4c3ba978.png"}, {"id": "vintox", "name": "VintoxBd IT Institute", "en": "VintoxBd IT Institute", "type": "IT learning & career institute", "status": "Live website", "desc": "An IT learning initiative offering practical courses, project-based learning and career guidance.", "story": "The institute presents a practical learning path for students and aspiring professionals. Its website describes live learning, hands-on projects, portfolio building and career preparation.", "features": ["Graphic design and UI/UX learning tracks", "Web development courses", "Digital marketing and social media management", "Freelancing and career bootcamp", "Video editing and motion graphics"], "stages": [["Learning mission", "Make practical digital skills more accessible."], ["Course pathways", "Organise learning across design, development, marketing and media."], ["Practice and career", "Connect lessons with projects, portfolios and career preparation."]], "preview": "school", "keywords": ["IT institute Bangladesh", "graphic design course", "web development training", "digital marketing course", "freelancing training"], "url": "https://vintoxbd.online/", "urlLabel": "Visit VintoxBd", "logo": "/assets/img/16b39f8022.jpg"}, {"id": "crometa", "name": "CROMETA", "en": "CROMETA", "type": "E-commerce brand", "status": "Brand project · owner description", "desc": "An e-commerce brand created to present products through a distinct, recognisable identity.", "story": "CROMETA is described by its owner as an e-commerce brand. Its project story can focus on brand identity, product presentation and the customer journey, while specific catalogue and store capabilities remain to be confirmed.", "features": ["Distinctive visual brand identity", "Product-led presentation", "Customer-focused shopping experience", "Room to expand the online catalogue"], "stages": [["Brand direction", "Establish a memorable visual identity."], ["Store experience", "Shape a clear product-discovery and shopping journey."], ["Growth", "Expand product and customer-facing features as the store develops."]], "preview": "shop", "keywords": ["CROMETA", "ecommerce brand", "online shopping brand", "product store"], "url": "", "urlLabel": "", "logo": "/assets/img/7450ccb470.png"}, {"id": "vintorex", "name": "Vintorex Shop.bd", "en": "Vintorex Shop.bd", "type": "E-commerce store", "status": "Store listing found · live status should be rechecked", "desc": "An online shop identity associated with product discovery and retail offers.", "story": "Vintorex Shop.bd is one of the e-commerce projects named by its owner. A previously indexed product page identifies the store, but the current store availability and catalogue should be checked before describing it as fully operational.", "features": ["Online product discovery", "Retail-focused brand presentation", "Customer enquiries and order journey", "Product categories and offers, subject to current store availability"], "stages": [["Store concept", "Create an online destination for product discovery."], ["Brand presentation", "Build a recognisable retail identity."], ["Current status", "Verify the active storefront and catalogue before publishing live claims."]], "preview": "vintorex", "keywords": ["Vintorex Shop.bd", "online shop Bangladesh", "ecommerce store", "product deals"], "url": "https://www.google.com/search?q=%22Vintorex+Shop.bd%22", "urlLabel": "Find Vintorex Shop.bd online", "logo": "/assets/img/5bdebbb9cf.jpg"}];const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lang=()=>document.documentElement.lang?.toLowerCase().startsWith('bn')||document.body.dataset.lang==='bn';
const copy=(p)=>({title:lang()?p.name:p.en,desc:p.desc,story:p.story});
const detail=document.createElement('section');detail.className='tm-project-detail';detail.id='tmProjectDetail';detail.setAttribute('aria-hidden','true');detail.innerHTML='<div class="tm-project-detail-inner" id="tmProjectContent"></div>';document.body.appendChild(detail);
let previousFocus=null;
function preview(p){const labels={caption:['Caption Studio','Write something worth sharing','Your idea starts here','Generate caption','Saved drafts'],mail:['Temporary Inbox','Your disposable address','Verification code detected','OTP Center','Privacy controls'],nick:['Name Studio','Your name, your style','Fancy text styles','Copy your favourite','Bio ideas'],call:['Caller Lookup','Understand an unfamiliar call','Public business details','Source transparency','Privacy-first lookup'],school:['Learning Hub','Build practical digital skills','Course pathways','Hands-on projects','Career roadmap'],shop:['CROMETA Store','Discover something new','Featured collection','Product details','Shopping experience'],vintorex:['Vintorex Shop','Explore the store','Product discovery','Offers and categories','Customer support']};const a=labels[p.preview]||labels.caption;return '<div class="tm-project-preview"><div class="tm-project-preview-head"><b>PROJECT PREVIEW</b><small>Illustrative interface · not a live screenshot</small></div><div class="tm-preview-window"><div class="tm-preview-bar"><i></i><i></i><i></i></div><div class="tm-preview-content"><div class="tm-preview-tile"><b>'+esc(a[0])+'</b><span>'+esc(a[1])+'</span></div><div class="tm-preview-tile"><b>'+esc(a[2])+'</b><span>'+esc(a[3])+'</span></div><div class="tm-preview-tile"><b>'+esc(a[4])+'</b><span>Designed around a clear, focused workflow</span></div><div class="tm-preview-tile"><b>'+esc(copy(p).title)+'</b><span>'+esc(p.type)+'</span></div></div></div></div>'}
function openProject(id){const p=PROJECTS.find(x=>x.id===id);if(!p)return;previousFocus=document.activeElement;const c=copy(p);const visit=p.url?'<a class="tm-project-visit" href="'+esc(p.url)+'" '+(p.url.startsWith('http')?'target="_blank" rel="noopener noreferrer"':'')+'>'+esc(p.urlLabel||'Open project')+' ↗</a>':'';document.getElementById('tmProjectContent').innerHTML='<div class="tm-project-top"><button class="tm-project-back" type="button" data-close-project>← '+(lang()?'প্রজেক্টে ফিরুন':'Back to projects')+'</button>'+visit+'</div><header class="tm-project-hero"><div><span class="tm-project-kicker">'+esc(p.type)+'</span><h2>'+esc(c.title)+'</h2><p>'+esc(c.desc)+'</p><span class="tm-project-status">'+esc(p.status)+'</span></div><img class="tm-project-hero-logo" src="'+p.logo+'" alt="'+esc(c.title)+' logo"></header>'+preview(p)+'<div class="tm-project-sections"><article class="tm-project-panel"><h3>'+(lang()?'প্রজেক্টের গল্প':'The story')+'</h3><p>'+esc(c.story)+'</p></article><article class="tm-project-panel"><h3>'+(lang()?'মূল ফিচার':'Key features')+'</h3><ul>'+p.features.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></article><article class="tm-project-panel"><h3>'+(lang()?'ডেভেলপমেন্টের ধাপ':'Project journey')+'</h3>'+p.stages.map((x,i)=>'<div class="tm-project-stage"><em>'+(i+1)+'</em><div><b>'+esc(x[0])+'</b><p style="margin:3px 0 0">'+esc(x[1])+'</p></div></div>').join('')+'</article><article class="tm-project-panel"><h3>'+(lang()?'SEO কীওয়ার্ড':'SEO keywords')+'</h3><div class="tm-project-keywords">'+p.keywords.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div><p class="tm-project-footnote">'+(lang()?'কীওয়ার্ডগুলো প্রজেক্টের বিষয়বস্তুর বর্ণনা; সার্চ র‍্যাঙ্কিংয়ের নিশ্চয়তা নয়।':'Keywords describe the project topic; they do not guarantee search rankings.')+'</p></article></div><p class="tm-project-footnote">'+(lang()?'নোট: প্রিভিউটি ডিজাইন বোঝানোর জন্য তৈরি নমুনা, আসল প্রোডাক্ট স্ক্রিনশট নয়।':'Note: The preview is an illustrative mockup, not a screenshot of the live product. Details not independently available online are identified as owner-provided descriptions or concepts.')+'</p>';
detail.classList.add('open');detail.setAttribute('aria-hidden','false');detail.scrollTop=0;document.body.style.overflow='hidden';history.replaceState(null,'',location.pathname+location.search+'#project-'+id);detail.querySelector('[data-close-project]').focus();}
function closeProject(){detail.classList.remove('open');detail.setAttribute('aria-hidden','true');document.body.style.overflow='';history.replaceState(null,'',location.pathname+location.search);if(previousFocus?.focus)previousFocus.focus()}
detail.addEventListener('click',e=>{if(e.target===detail||e.target.closest('[data-close-project]'))closeProject()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&detail.classList.contains('open'))closeProject()});
function decorate(){const list=document.getElementById('tmProjectGrid');if(!list)return;const current=lang()?'bn':'en';if(list.dataset.tmLang===current)return;list.dataset.tmLang=current;const title=document.getElementById('tmPortfolioTitle'),desc=document.getElementById('tmPortfolioDesc'),kick=document.getElementById('tmPortfolioKicker');if(title)title.textContent=lang()?'প্রজেক্ট ও ডিজিটাল অভিজ্ঞতা':'Projects & Digital Experiences';if(desc)desc.textContent=lang()?'ডেভেলপারের যাত্রায় তৈরি বিভিন্ন প্রোডাক্ট, ব্র্যান্ড ও আইডিয়ার বিস্তারিত পরিচিতি।':'A closer look at the products, brands and ideas built along the way.';if(kick)kick.textContent=lang()?'নির্বাচিত কাজ':'SELECTED WORK';list.innerHTML=PROJECTS.map(p=>'<li><button class="tm-project-card" type="button" data-project-open="'+p.id+'"><img class="tm-project-logo" src="'+p.logo+'" alt="" loading="lazy"><span class="tm-project-type">'+esc(p.type)+'</span><h4>'+esc(lang()?p.name:p.en)+'</h4><p>'+esc(p.desc)+'</p><span class="tm-project-open">'+(lang()?'বিস্তারিত দেখুন':'Explore project')+'<span class="tm-project-arrow">→</span></span></button></li>').join('')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-project-open]');if(b)openProject(b.dataset.projectOpen)});const mo=new MutationObserver(decorate);mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['lang','data-lang']});decorate();
const requested=location.hash.match(/^#project-(.+)$/);if(requested)openProject(requested[1]);
})();

;

(()=>{const f=document.getElementById('howFlow');if(!f)return;f.classList.add('fs-js');
 const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!('IntersectionObserver' in window)||reduce()){f.classList.add('play');return}
 new IntersectionObserver(es=>es.forEach(e=>{
  if(e.intersectionRatio>=.3)f.classList.add('play');
  else if(e.intersectionRatio===0)f.classList.remove('play')}),{threshold:[0,.3]}).observe(f)})();

;

(()=>{const splash=document.getElementById('splash');if(!splash)return;let closed=false;const close=()=>{if(closed)return;closed=true;if(!splash.isConnected)return;splash.classList.add('out');setTimeout(()=>{if(splash.isConnected)splash.remove();if(window.__tmForceHomeTop){window.__tmForceHomeTop();requestAnimationFrame(window.__tmForceHomeTop)}},850)};const skip=document.getElementById('skip');if(skip)skip.addEventListener('click',close,{once:true});setTimeout(close,10000);})();
