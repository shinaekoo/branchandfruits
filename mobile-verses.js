// Each slash marks a phrase boundary. Keep the canonical verse as the source of the words.
const phrases = {
 en:'I am the vine;/you are the branches./If you remain in me/and I in you,/you will bear/much fruit;/apart from me/you can do nothing.',
 ko:'나는 포도나무요/너희는 가지라/그가 내 안에,/내가 그 안에 거하면/사람이 열매를/많이 맺나니/나를 떠나서는/너희가 아무 것도/할 수 없음이라',
 el:'Ἐγώ εἰμι ἡ ἄμπελος,/ὑμεῖς τὰ κλήματα·/ὁ μένων ἐν ἐμοί,/κἀγὼ ἐν αὐτῷ,/οὗτος φέρει/καρπὸν πολύν·/ὅτι χωρὶς ἐμοῦ/οὐ δύνασθε/ποιεῖν οὐδέν.',
 la:'Ego sum vitis,/vos palmites:/qui manet in me,/et ego in eo,/hic fert/fructum multum,/quia sine me/nihil potestis facere.',
 de:'Ich bin der Weinstock,/ihr seid die Reben./Wer in mir bleibt/und ich in ihm,/der bringt viele Frucht,/denn ohne mich/könnt ihr nichts tun.',
 fr:'Je suis le cep,/vous êtes les sarments./Celui qui demeure/en moi et en qui/je demeure porte/beaucoup de fruit,/car sans moi/vous ne pouvez/rien faire.',
 zh:'我是葡萄樹，/你們是枝子。/常在我裡面的，/我也常在他裡面，/這人就多結果子；/因為離了我，/你們就不能做甚麼。',
 es:'Yo soy la vid,/vosotros los pámpanos:/el que está en mí,/y yo en él,/éste lleva mucho fruto;/porque sin mí/nada podéis hacer.',
 it:'Io son la vite,/voi siete i tralci./Colui che dimora in me/e nel quale io dimoro,/porta molto frutto;/perché senza di me/non potete far nulla.',
 ru:'Я есмь лоза,/а вы ветви;/кто пребывает во Мне,/и Я в нем,/тот приносит/много плода;/ибо без Меня/не можете/делать ничего.',
 ja:'わたしはぶどうの木、/あなたがたは/その枝である。/もし人がわたしに/つながっており、/またわたしがその人と/つながっておれば、/その人は実を豊かに/結ぶようになる。/わたしから離れては、/あなたがたは何一つ/できないからである。',
 pt:'Eu sou a videira;/vós sois as varas./Quem permanece/em mim e eu nele,/esse dá muito fruto;/porque sem mim/nada podeis fazer.'
};
export function phoneLines(lang,text) {
 const lines = phrases[lang]?.split('/');
 const compact = t => t.replace(/\s/g,'');
 return lines && compact(lines.join('')) === compact(text) ? lines : null;
}
export function fitVerse(el) {
 const stage=el.parentElement;
 el.style.removeProperty('font-size');
 const size=parseFloat(getComputedStyle(el).fontSize);
 const widest=Math.max(...Array.from(el.children,line=>line.getBoundingClientRect().width));
 const factor=Math.min(1,(stage.clientWidth-2)/widest,(stage.clientHeight-4)/el.offsetHeight);
 el.style.fontSize=Math.floor(size*factor*10)/10+'px';
}
