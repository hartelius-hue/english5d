(function loadAdvancedChapterBooks(){
'use strict';
const lib=window.ENGLISH_LIBRARY,editions=window.ENGLISH_LIBRARY_CHAPTERS||{};
if(!lib||!Array.isArray(lib.books))return;
for(const b of lib.books){
 const extra=editions[b.id];
 if(b.level!==3||!extra)continue;
 if(!Array.isArray(extra.pages)||extra.pages.length<5||extra.pages.length!==extra.chapterTitles.length)continue;
 if(!Array.isArray(extra.questions)||extra.questions.length<6)continue;
 Object.assign(b,extra,{kind:'chapters',advanced:true});
}
})();
