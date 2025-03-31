"use strict";(globalThis._cf=globalThis._cf||[]).push([[93928],{548302:(e,t,r)=>{r.d(t,{Z:()=>i});var o=Number.isNaN||function(e){return"number"==typeof e&&e!=e};function n(e,t){if(e.length!==t.length)return!1;for(var r=0;r<e.length;r++)if(n=e[r],i=t[r],!(n===i||o(n)&&o(i)))return!1;var n,i;return!0}function i(e,t){void 0===t&&(t=n);var r=null;function o(){for(var o=[],n=0;n<arguments.length;n++)o[n]=arguments[n];if(r&&r.lastThis===this&&t(o,r.lastArgs))return r.lastResult;var i=e.apply(this,o);return r={lastResult:i,lastArgs:o,lastThis:this},i}return o.clear=function(){r=null},o}},402686:(e,t,r)=>{r.d(t,{Af:()=>l,CW:()=>d,Df:()=>n,KE:()=>i,N_:()=>s,ct:()=>c,sE:()=>a});var o=r(876111);const n=12,i="20px",a="4px",s=(0,o.ww)(),l=2*s,d="--ds--code--line-number-bg-color",c="--ds--code--bg-color"},875344:(e,t,r)=>{r.d(t,{Rm:()=>p,w9:()=>h,HX:()=>u});var o=r(402686),n=r(548302),i=r(219695);const a=()=>({fontFamily:'var(--ds-font-family-code, ui-monospace, Menlo, "Segoe UI Mono", "Ubuntu Mono", monospace)',fontFamilyItalic:`SFMono-MediumItalic, ${(0,i.Z)("font.family.code")}`,backgroundColor:"var(--ds-background-neutral, #091E420F)",textColor:"var(--ds-text, #172B4D)",lineNumberColor:"var(--ds-text-subtlest, #626F86)",lineNumberBgColor:"var(--ds-background-neutral, #091E420F)"}),s=(0,n.Z)((()=>({highlightedLineBgColor:"var(--ds-background-neutral, #091E420F)",highlightedLineBorderColor:"var(--ds-border-focused, #388BFF)",substringColor:"var(--ds-text-subtlest, #626F86)",keywordColor:"var(--ds-text-accent-blue, #0055CC)",attributeColor:"var(--ds-text-accent-teal, #206A83)",selectorTagColor:"var(--ds-text-accent-blue, #0055CC)",docTagColor:"var(--ds-text-accent-yellow, #7F5F01)",nameColor:"var(--ds-text-accent-blue, #0055CC)",builtInColor:"var(--ds-text-accent-blue, #0055CC)",literalColor:"var(--ds-text-accent-blue, #0055CC)",bulletColor:"var(--ds-text-accent-blue, #0055CC)",codeColor:"var(--ds-text-accent-blue, #0055CC)",regexpColor:"var(--ds-text-accent-teal, #206A83)",symbolColor:"var(--ds-text-accent-teal, #206A83)",variableColor:"var(--ds-text-accent-teal, #206A83)",templateVariableColor:"var(--ds-text-accent-teal, #206A83)",linkColor:"var(--ds-text-accent-purple, #5E4DB2)",selectorAttributeColor:"var(--ds-text-accent-teal, #206A83)",selectorPseudoColor:"var(--ds-text-accent-teal, #206A83)",typeColor:"var(--ds-text-accent-teal, #206A83)",stringColor:"var(--ds-text-accent-green, #216E4E)",selectorIdColor:"var(--ds-text-accent-teal, #206A83)",selectorClassColor:"var(--ds-text-accent-teal, #206A83)",quoteColor:"var(--ds-text-accent-teal, #206A83)",templateTagColor:"var(--ds-text-accent-teal, #206A83)",titleColor:"var(--ds-text-accent-purple, #5E4DB2)",sectionColor:"var(--ds-text-accent-purple, #5E4DB2)",commentColor:"var(--ds-text-subtlest, #626F86)",metaKeywordColor:"var(--ds-text-accent-green, #216E4E)",metaColor:"var(--ds-text-subtlest, #626F86)",functionColor:"var(--ds-text, #172B4D)",numberColor:"var(--ds-text-accent-blue, #0055CC)",prologColor:"var(--ds-text-accent-blue, #0055CC)",cdataColor:"var(--ds-text-subtlest, #626F86)",punctuationColor:"var(--ds-text, #172B4D)",propertyColor:"var(--ds-text-accent-purple, #5E4DB2)",constantColor:"var(--ds-text-accent-teal, #206A83)",booleanColor:"var(--ds-text-accent-blue, #0055CC)",charColor:"var(--ds-text, #172B4D)",insertedColor:"var(--ds-text-accent-green, #216E4E)",deletedColor:"var(--ds-text-accent-red, #AE2E24)",operatorColor:"var(--ds-text, #172B4D)",atruleColor:"var(--ds-text-accent-green, #216E4E)",importantColor:"var(--ds-text-accent-yellow, #7F5F01)"}))),l=e=>({minWidth:`calc(${e.lineNumberWidth} + ${o.Af}px) !important`,fontStyle:"normal !important",color:`${e.lineNumberColor} !important`,flexShrink:0,boxSizing:"border-box",paddingRight:`${o.N_}px !important`,paddingLeft:o.N_,marginRight:o.N_,textAlign:"right",userSelect:"none",display:"block","&::after":{content:"attr(data-ds--line-number)"}}),d=e=>({".token":{"&:not([class=token],[data-ds--code--row--highlight],[data-ds--code--row])":{all:"unset"},"&.key,&.keyword":{color:e.keywordColor,fontWeight:"bolder"},"&.attr-name":{color:e.attributeColor},"&.selector":{color:e.selectorTagColor},"&.comment,&.block-comment":{color:e.commentColor,fontFamily:e.fontFamilyItalic,fontStyle:"italic"},"&.function-name":{color:e.sectionColor},"&.doctype":{color:e.docTagColor},"&.substr":{color:e.substringColor},"&.namespace":{color:e.nameColor},"&.builtin":{color:e.builtInColor},"&.entity":{color:e.literalColor},"&.bullet":{color:e.bulletColor},"&.code":{color:e.codeColor},"&.regex":{color:e.regexpColor},"&.symbol":{color:e.symbolColor},"&.variable":{color:e.variableColor},"&.url":{color:e.linkColor},"&.selector-attr":{color:e.selectorAttributeColor},"&.selector-pseudo":{color:e.selectorPseudoColor},"&.type":{color:e.typeColor},"&.quote":{color:e.quoteColor},"&.tag":{color:e.templateTagColor},"&.string":{color:e.stringColor},"&.class-name":{color:e.sectionColor},"&.title":{color:e.titleColor},"&.section":{color:e.sectionColor},"&.meta-keyword":{color:e.metaKeywordColor},"&.meta":{color:e.metaColor},"&.italic":{fontStyle:"italic"},"&.bold":{fontWeight:"bolder"},"&.function":{color:e.functionColor},"&.number":{color:e.numberColor},"&.attr-value":{color:e.attributeColor},"&.prolog":{color:e.prologColor},"&.cdata":{color:e.cdataColor},"&.punctuation":{color:e.punctuationColor},"&.property":{color:e.propertyColor},"&.constant":{color:e.constantColor},"&.deleted":{color:e.deletedColor},"&.boolean":{color:e.booleanColor},"&.char":{color:e.charColor},"&.inserted":{color:e.insertedColor},"&.operator":{color:e.operatorColor},"&.atrule":{color:e.atruleColor},"&.important":{color:e.importantColor,fontWeight:"var(--ds-font-weight-bold, 700)"}}}),c=e=>({fontSize:o.Df,fontFamily:e.fontFamily,fontWeight:"var(--ds-font-weight-regular, 400)",backgroundColor:`var(${o.ct},${e.backgroundColor})`,color:e.textColor,borderStyle:"none",borderRadius:"var(--ds-border-radius, 3px)"}),p=e=>(t,r,n,i)=>({'code[class*="language-"], pre[class*="language-"], code':{all:"unset",padding:n?`${o.N_}px 0`:o.N_,tabSize:4},display:"flex",lineHeight:o.KE,overflowX:"auto",whiteSpace:"pre",direction:"ltr",...c(e),...d(e),"& .linenumber, .ds-sh-line-number":l(e),"& .linenumber":{display:"inline-block !important",float:"left"},"& [data-ds--code--row]":{display:n?"flex":"block",paddingRight:`${o.N_}px !important`,marginRight:`-${o.N_}px`},"& [data-ds--code--row--highlight]":{background:`${e.highlightedLineBgColor}`,"&::before, &::after":{clipPath:"inset(100%)",clip:"rect(1px, 1px, 1px, 1px)",height:"1px",overflow:"hidden",position:"absolute",whiteSpace:"nowrap",width:"1px"},"&::before":{content:`" [${t}] "`},"&::after":{content:`" [${r}] "`}},"& [data-ds--code--row--highlight] .linenumber":{borderLeft:`${o.sE} solid ${e.highlightedLineBorderColor}`,paddingLeft:o.N_/2+"px !important",position:"relative"},"& [data-ds--code--row--highlight] .linenumber::before":{content:'""',position:"absolute",width:o.sE,top:"-1px",left:`-${o.sE}`,borderTop:`1px solid ${e.highlightedLineBorderColor}`},"[data-ds--code--row--highlight] + [data-ds--code--row]:not([data-ds--code--row--highlight]), [data-ds--code--row]:not([data-ds--code--row--highlight]) + [data-ds--code--row--highlight]":{borderTop:"1px dashed transparent"},"[data-ds--code--row--highlight]:last-child":{borderBottom:"1px dashed transparent"},"& code:first-of-type":{paddingRight:"0px !important",backgroundImage:n?`linear-gradient(to right, var(${o.CW},${e.lineNumberBgColor}), var(${o.CW},${e.lineNumberBgColor})\n    calc(${e.lineNumberWidth} + ${o.Af}px), transparent calc(${e.lineNumberWidth} + ${o.Af}px), transparent)`:void 0},"& code:last-of-type":{paddingRight:`${o.N_}px !important`,flexBasis:"auto",flexGrow:1,flexShrink:i?1:0,wordBreak:"break-word"},"code > span:only-child:empty:before, code > span:only-child > span:only-child:empty:before":{content:'" "'}}),u=()=>{const e=a();return{...c(e),display:"inline",padding:"2px 0.5ch",boxDecorationBreak:"clone",fontSize:"0.875em",overflow:"auto",overflowWrap:"break-word",whiteSpace:"pre-wrap"}},h=e=>{return{...a(),...s(),lineNumberWidth:e?(t=e,t?`${t.toFixed(0).length}ch`:"1ch"):void 0};var t}},435378:(e,t,r)=>{r.d(t,{e:()=>n});var o=r(936932);const n=e=>{let t=!1;return{transformedAdf:(0,o.f)(e,{mediaSingle:e=>{if(!e.marks||!e.content||"media"!==e.content[0]?.type)return e;let r=null;if(e.marks.forEach(((o,n)=>{"link"===o.type&&(r=o,e.marks?.splice(n,1),t=!0)})),0===e.marks.length&&delete e.marks,r){const t=e.content[0];t.marks?.every((e=>"link"!==e.type))?t.marks.push(r):t.marks||(t.marks=[r])}return e}}),isTransformed:t}}},572759:(e,t,r)=>{r.d(t,{s:()=>E});var o={};r.r(o),r.d(o,{alignment:()=>n.ox,annotation:()=>n.dQ,backgroundColor:()=>n.Cz,blockCard:()=>n._X,blockRootOnly:()=>n.ZT,block_content:()=>n.uI,blockquote:()=>n.Mm,bodiedExtension:()=>n.Hd,bodiedExtension_with_marks:()=>n.$F,border:()=>n.Cg,breakout:()=>n.Di,bulletList:()=>n.iI,caption:()=>n.VJ,code:()=>n.TU,codeBlock:()=>n.FD,codeBlock_root_only:()=>n.uA,confluenceInlineComment:()=>n.o4,dataConsumer:()=>n.hA,date:()=>n.hT,decisionItem:()=>n.Og,decisionList:()=>n.w1,doc:()=>n.JU,em:()=>n.em,embedCard:()=>n._1,emoji:()=>n.rP,expand:()=>n.jn,expand_root_only:()=>n.D0,extension:()=>n.AO,extensionFrame:()=>n.gl,extension_with_marks:()=>n.ZE,fragment:()=>n.Dx,hardBreak:()=>n.lK,heading:()=>n.nP,heading_with_alignment:()=>n.v4,heading_with_indentation:()=>n.rY,heading_with_no_marks:()=>n.QE,indentation:()=>n.NY,inlineCard:()=>n.DB,inlineExtension:()=>n.mF,inlineExtension_with_marks:()=>n.OE,inline_content:()=>n.RW,layoutColumn:()=>n.H5,layoutSection:()=>n.I6,layoutSection_full:()=>n.GF,layoutSection_with_single_column:()=>n.xt,link:()=>n.p4,listItem:()=>n.qb,media:()=>n.BC,mediaGroup:()=>n._Q,mediaInline:()=>n.js,mediaSingle:()=>n.yC,mediaSingle_caption:()=>n.oH,mediaSingle_full:()=>n.j1,mention:()=>n.Pl,multiBodiedExtension:()=>n.Y_,nestedExpand:()=>n.K7,nestedExpand_content:()=>n.nd,nestedExpand_with_no_marks:()=>n.gX,non_nestable_block_content:()=>n.xe,orderedList:()=>n.dq,panel:()=>n.Bn,paragraph:()=>n.An,paragraph_with_alignment:()=>n.Kq,paragraph_with_indentation:()=>n.B0,paragraph_with_no_marks:()=>n.rN,placeholder:()=>n.W$,rule:()=>n.jR,status:()=>n.i7,strike:()=>n.Yp,strong:()=>n.fK,subsup:()=>n.ZB,table:()=>n.Kz,tableCell:()=>n.K5,tableHeader:()=>n.Rt,tableRow:()=>n.RL,taskItem:()=>n.pH,taskList:()=>n.ot,text:()=>n.fL,textColor:()=>n.zP,text_code_inline:()=>n.qo,text_formatted:()=>n.oW,text_link_inline:()=>n.F3,text_with_no_marks:()=>n.hF,underline:()=>n.eC});var n=r(715718);const i=e=>null!=e,a=e=>"number"==typeof e&&!isNaN(e)&&isFinite(e),s=e=>"number"==typeof e&&isFinite(e)&&Math.floor(e)===e,l=e=>!0===e||!1===e||"[object Boolean]"===toString.call(e),d=e=>"string"==typeof e||e instanceof String,c=e=>"object"==typeof e&&null!==e&&!Array.isArray(e),p=(e,t,r)=>(t[r]=e[r],t),u=e=>Array.isArray(e)?e:[e];const h={safeUrl:r(170442).w6};function f(e,t=e=>e){if(e.props&&e.props.marks){const{items:r,...o}=e.props.marks;return{...e,props:{...e.props,marks:{...o,items:r.length?Array.isArray(r[0])?r.map(t):[t(r)]:[[]]}}}}return e}const m=(e,t)=>Object.keys(e).reduce(((r,o)=>(r[t(o,e[o],e)?0:1].push(o),r)),[[],[]]);const g=e=>!!e.props;function b(e,t){if(!i(t))return!!e.optional;if(g(e)){const[r,o]=m(e.props,((e,r)=>b(r,t[e])));return 0===o.length}if(!i(e.type))return!!e.optional;switch(e.type){case"boolean":return l(t);case"number":return a(t)&&(!i(e.minimum)||e.minimum<=t)&&(!i(e.maximum)||e.maximum>=t);case"integer":return s(t)&&(!i(e.minimum)||e.minimum<=t)&&(!i(e.maximum)||e.maximum>=t);case"string":const r=e=>"string"==typeof t&&i(h[e])&&h[e](t);return d(t)&&(!i(e.minLength)||e.minLength<=t.length)&&(!i(e.validatorFn)||r(e.validatorFn))&&(!e.pattern||new RegExp(e.pattern).test(t));case"object":return c(t);case"array":if(Array.isArray(t)){const r=!!e.isTupleLike,{minItems:o,maxItems:n}=e;if(void 0!==o&&t.length<o||void 0!==n&&t.length>n)return!1;if(r){const r=Math.min(e.items.length,t.length);return Array(r).fill(null).every(((r,o)=>b(e.items[o],t[o])))}return t.every((t=>e.items.some((e=>b(e,t)))))}return!1;case"enum":return d(t)&&e.values.indexOf(t)>-1}}const v=(e,t)=>`${e}: ${t}.`,w=e=>{if(e&&e.props&&e.props.content){const{allowUnsupportedBlock:t,allowUnsupportedInline:r}=e.props.content;return{allowUnsupportedBlock:t,allowUnsupportedInline:r}}return{}},y=(e,t,r)=>{const o=v(e.type,"invalid content");if(t)return t({...e},{code:"INVALID_CONTENT",message:o},w(r));throw new Error(o)},k=(e,t,r,o)=>{const n=o||v(t.type,"unsupported mark");if(r)return r({...t},{code:e,message:n,meta:t},{allowUnsupportedBlock:!1,allowUnsupportedInline:!1,isMark:!0});throw new Error(n)},C=(e,t,r,o,n)=>{if(n)return n({type:e.type},{code:t,message:o,meta:r},{allowUnsupportedBlock:!1,allowUnsupportedInline:!1,isMark:!1,isNodeAttribute:!0});throw new Error(o)};function E(e,t,r){const n=function(e,t){return Object.keys(o).reduce(((r,n)=>{const i={...o[n]};return i.props&&(i.props={...i.props},i.props.content&&(d(i.props.content)&&(i.props.content=o[i.props.content]),Array.isArray(i.props.content)?i.props.content={type:"array",items:(i.props.content||[]).map((e=>e.items))}:i.props.content={...i.props.content},i.props.content.items=i.props.content.items.map((e=>d(e)?Array.isArray(o[e])?o[e]:[e]:e)).map((r=>r.map((e=>Array.isArray(o[e])?o[e]:d(e)?e:["text",e])).filter((t=>{if(e){if(Array.isArray(t)){const r=e.indexOf(t[0])>-1;return r&&t[1]?.props?.content?.items?t[1].props.content.items.every((t=>e.indexOf(t)>-1)):r}return e.indexOf(t)>-1}return!0})).map((e=>Array.isArray(e)&&t?[e[0],f(e[1])]:e)))))),r[n]=i,r}),{})}(e,t),{mode:a="strict",allowPrivateAttributes:s=!1}=r||{},l=(e,t,r,o,d=!1)=>{const{type:f}=e,g={...e},C=(e,r,n)=>{const i=v(f,r);if(t)return{valid:!1,entity:t(g,{code:e,message:i,meta:n},w(o))};throw new Error(i)};if(!f)return C("INVALID_TYPE","ProseMirror Node/Mark should contain a `type`");{const o=function(e,t){if(!t)return{};for(let r=0,o=t.length;r<o;r++){const o=t[r];let n=o,i={};if(Array.isArray(o)&&([n,i]=o),n===e)return i}return!1}(f,r);if(!1===o)return d?{valid:!1}:C("INVALID_TYPE","type not allowed here");const w=n[f];if(!w)return C("INVALID_TYPE",`${f}: No validation spec found for type!`);const E=function(e,t,r,o,n,d,f,g){const w={hasValidated:!1},C=function(e,t){return{...e,...t,...e.props?{props:{...e.props,...t.props||{}}}:{}}}(e,t);if(!C)return w;const E=function(e,t,r){let o={valid:!0,entity:t};e.required&&(e.required.every((e=>i(t[e])))||(o=r("MISSING_PROPERTIES","required prop missing")));return o}(C,r,o);if(!E.valid)return{hasValidated:!0,result:E};if(!C.props){const e=Object.keys(r);return e.length>1?{hasValidated:!0,result:o("REDUNDANT_PROPERTIES",`redundant props found: ${Object.keys(r).join(", ")}`,{props:e})}:w}const x=function(e,t,r){let o={valid:!0,entity:t};e.props.text&&i(t.text)&&!b(e.props.text,t.text)&&(o=r("INVALID_TEXT","'text' validation failed"));return o}(C,r,o);if(!x.valid)return{hasValidated:!0,result:x};const T=function(e,t,r){let o={valid:!0,entity:t};if(e.props.content&&t.content){const{minItems:n,maxItems:a}=e.props.content,s=t.content.length;i(n)&&n>s?o=r("INVALID_CONTENT_LENGTH",`'content' should have more than ${n} child`,{length:s,requiredLength:n,type:"minimum"}):i(a)&&a<s&&(o=r("INVALID_CONTENT_LENGTH",`'content' should have less than ${a} child`,{length:s,requiredLength:a,type:"maximum"}))}return o}(C,r,o);if(!T.valid)return{hasValidated:!0,result:T};const[,_]=m(C.props,((e,t)=>(Array.isArray(t)?!C.required?.includes(e):t.optional)||i(r[e])));if(_.length)return{hasValidated:!0,result:o("MISSING_PROPERTIES","required prop missing",{props:_})};const S=function(e,t,r,o,n){const i=e.props&&e.props.attrs;if(t.attrs){if(!i){if(o)return function(e,t){const r=v("redundant attributes found",Object.keys(t).join(", ")),o={valid:!0,originalMark:e,errorCode:"REDUNDANT_ATTRIBUTES",message:r};return{valid:!1,marksValidationOutput:[o]}}(t,t.attrs);return h(t,r,[],Object.keys(t.attrs),n)}const{hasUnsupportedAttrs:a,redundantAttrs:l,invalidAttrs:d}=function(e,t,r){const o=function(e,t){let r=[],o={};if(e.props&&e.props.attrs){const n=u(e.props.attrs);for(let e=0,i=n.length;e<i;++e){const i=n[e];if(i&&i.props&&([,r]=m(i.props,((e,r)=>b(r,t.attrs[e])))),o=i,!r.length)break}}return{invalidAttrs:r,validatorAttrs:o}}(e,t),{invalidAttrs:n}=o,i=o.validatorAttrs,a=Object.keys(r).filter((e=>!(s&&e.startsWith("__")))).filter((e=>!i.props[e])),l=a.length>0,d=n.length||l;return{hasUnsupportedAttrs:d,invalidAttrs:n,redundantAttrs:a}}(e,t,t.attrs);if(a)return o?function(e,t,r){let o="INVALID_ATTRIBUTES",n=v(e.type,"'attrs' validation failed");const i=r.length,a=i&&t.length;!a&&i&&(o="REDUNDANT_ATTRIBUTES",n=v("redundant attributes found",r.join(", ")));const s={valid:!0,originalMark:e,errorCode:o,message:n};return{valid:!1,marksValidationOutput:[s]}}(t,d,l):h(t,r,d,l,n)}return{valid:!0,entity:t}}(C,r,n,g,f);if(!S.valid)return{hasValidated:!0,result:S};if(g&&S.valid)return{hasValidated:!0,result:S};const $=function(e,t,r,o,n){const s={valid:!0,entity:t},[l,d]=m(t,(t=>i(e.props[t])));if(d.length)if("loose"===a)o={type:n},l.reduce(((e,r)=>p(t,e,r)),o);else if(!(d.indexOf("marks")>-1||d.indexOf("attrs")>-1)||1!==d.length)return r("REDUNDANT_PROPERTIES",`redundant props found: ${d.join(", ")}`,{props:d});return s}(C,r,o,n,d);if(!$.valid)return{hasValidated:!0,result:$};if(C.props.content){const e=C.props.content;if(r.content){const t=(t,r)=>{if(void 0===t)return t;const o=(e,t,r,o,n=!1)=>{let i=!0;if(e&&e.marks&&t){const a=t.filter((e=>e.valid)),s=t.map((e=>e.valid?e.newMark:a.length||o||n||"INVALID_TYPE"===e.errorCode||"INVALID_CONTENT"===e.errorCode||"REDUNDANT_ATTRIBUTES"===e.errorCode||"INVALID_ATTRIBUTES"===e.errorCode?k(e.errorCode,e.originalMark,r,e.message):void 0)).filter(Boolean);s.length?e.marks=s:(delete e.marks,i=!1)}return{valid:i,entity:e}};if(!!e.isTupleLike){const{entity:n,marksValidationOutput:i}=l(t,f,u(e.items[r]||e.items[e.items.length-1]),C),{entity:a}=o(n,i,f,!1,!0);return a}const n=e.items.filter((e=>!Array.isArray(e)||e.some((e=>(Array.isArray(e)?e[0]:e)===t.type))));if(n.length){if(n.length>1)throw new Error("Consider using Tuple instead!");const e=u(n[0]).filter((e=>(Array.isArray(e)?e[0]:e)===t.type));if(0===e.length)return y(t,f,C);let r,a;for(let n=0,s=e.length;n<s;n++)try{const r=[e[n]],{valid:i,entity:s,marksValidationOutput:d}=l(t,f,r,C);if(i){const t=n===e.length-1,{valid:r,entity:i}=o(s,d,f,t),l=i&&i.marks&&i.marks.filter((e=>"unsupportedMark"===e.type))||[];if(r&&!l.length)return i;a=a||s}else a=a||s}catch(i){r=r||i}if(f)return a;throw r}return y(t,f,C)};n.content=r.content.map(t).filter(Boolean)}else if(!e.optional)return{hasValidated:!0,result:o("MISSING_PROPERTIES","missing `content` prop")}}if(r.marks)return{hasValidated:!0,result:c(C,r,f,n,o)};return w}(w,o,e,C,g,f,t,d);if(E.hasValidated&&E.result)return E.result}return{valid:!0,entity:g}};return(e,t,r,o)=>{const n=l(e,t,r,o);return{entity:n.entity,valid:n.valid}};function c(e,r,o,n,i){let s;if(e.props&&e.props.marks){const i=function(e){const{items:t}=e.props.marks,r=t.length?Array.isArray(t[0])?t[0]:t:[];return r}(e),d=function(e,r,o,n){return e.marks?e.marks.map((e=>{const i=!t||t.indexOf(e.type)>-1;if("strict"===a&&i){const t=l(e,r,o,n,!0),i=t.entity;return i?{valid:!0,originalMark:e,newMark:i}:t.marksValidationOutput&&t.marksValidationOutput.length?{valid:!1,originalMark:e,errorCode:t.marksValidationOutput[0].errorCode,message:t.marksValidationOutput[0].message}:{valid:!1,originalMark:e,errorCode:"INVALID_TYPE"}}return{valid:!1,originalMark:e,errorCode:"INVALID_CONTENT"}})):[]}(r,o,i,e);s={valid:!0,entity:n,marksValidationOutput:d}}else s=function(e,t,r,o){const n="REDUNDANT_MARKS",i=e.marks||[],a=i.map((e=>"unsupportedNodeAttribute"===e.type?e:k(n,e,r)));return a.length?(t.marks=a,{valid:!0,entity:t}):o("REDUNDANT_MARKS","redundant marks",{marks:Object.keys(i)})}(r,n,o,i);return s}function h(e,t,r,o,n){const i=r.concat(o);let a={valid:!0,entity:e};const s=v(e.type,"'attrs' validation failed");return t.marks=function(e,t,r,o,n,i){const a={};for(const d in r)a[r[d]]=e.attrs&&e.attrs[r[d]],t.attrs&&delete t.attrs[r[d]];const s=C(e,o,a,n,i),l={...t};if(l.marks){if(!s)return l.marks;const e=l.marks.find((e=>e.type===s.type));return e?e.attrs=s.attrs:l.marks.push(s),l.marks}return[s]}(e,t,i,"UNSUPPORTED_ATTRIBUTES",s,n),a={valid:!0,entity:t},a}}},508429:(e,t,r)=>{r.d(t,{Z:()=>i});var o=Number.isNaN||function(e){return"number"==typeof e&&e!=e};function n(e,t){if(e.length!==t.length)return!1;for(var r=0;r<e.length;r++)if(n=e[r],i=t[r],!(n===i||o(n)&&o(i)))return!1;var n,i;return!0}function i(e,t){void 0===t&&(t=n);var r=null;function o(){for(var o=[],n=0;n<arguments.length;n++)o[n]=arguments[n];if(r&&r.lastThis===this&&t(o,r.lastArgs))return r.lastResult;var i=e.apply(this,o);return r={lastResult:i,lastArgs:o,lastThis:this},i}return o.clear=function(){r=null},o}},485097:(e,t,r)=>{r.d(t,{y:()=>n});var o=r(834406);function n(){try{return Boolean("undefined"==typeof document||void 0!==o&&!1)}catch(e){return!1}}},352333:(e,t,r)=>{r.d(t,{B8:()=>a,cM:()=>i,tz:()=>o});const o=(e,t)=>{if("com.atlassian.ecosystem"===t)return[e,"default"];const[r,o="default"]=e.split(":");return[r,o]},n=(e,t)=>t&&"default"!==t?`${e}:${t}`:e;function i(e,t){return"function"==typeof e?e:"node"===e.type&&t.modules.nodes?function(e,t){if(!t.modules.nodes)return;const r=t.modules.nodes[e.key],o=n(t.key,e.key),i={type:r.type,attrs:{extensionType:t.type,extensionKey:o,parameters:e.parameters}};if("bodiedExtension"===r.type)return{...i,content:[{type:"paragraph",content:[]}]};if("multiBodiedExtension"===r.type)return{...i,content:[{type:"extensionFrame",content:[{type:"paragraph",content:[]}]}]};return i}(e,t):void 0}const a=async e=>{const t=await e;return t&&t.__esModule?t.default:t}},260078:(e,t,r)=>{r.d(t,{BV:()=>a,jw:()=>s,rS:()=>n,vz:()=>o,wb:()=>i});const o=250,n=200,i=o/n,a=0,s={p:22,h1:36,h2:31,h3:25,h4:23,h5:20,h6:18}},364737:(e,t,r)=>{r.d(t,{$u:()=>h,AH:()=>a,G0:()=>u,K4:()=>s,Lv:()=>c,RN:()=>i,Rr:()=>l,wz:()=>p});var o=r(728165),n=r(260078);const i="media-inline-image-wrapper",a="--editor-media-inline-image-aspect-ratio",s="--editor-media-inline-image-border-size",l="--editor-media-inline-image-border-color",d=(e,t=0)=>o.iv`
	/* Editor style */
	> .mediaInlineView-content-wrap > .${i},
  > :is(a, span[data-mark-type='border']) .mediaInlineView-content-wrap > .${i},
  /* Renderer style */
  > .${i},
  > :is(a, span[data-mark-type='border']) .${i} {
		height: ${e}px;
		transform: translateY(${t}px);
	}
`,c=o.iv`
	// p, h3, and action items
	.${i} {
		height: ${n.jw.p}px;
		transform: translateY(-2px);
	}

	h1 {
		${d(n.jw.h1,-3)}
	}

	h2 {
		${d(n.jw.h2,-3)}
	}

	h3 {
		${d(n.jw.h3,-2)}
	}

	h4 {
		${d(n.jw.h4,-2)}
	}

	h5 {
		${d(n.jw.h5,-2)}
	}

	h6 {
		${d(n.jw.h6,-2)}
	}
`,p=(0,o.iv)({display:"inline-flex",cursor:"pointer",justifyContent:"center",alignItems:"center",verticalAlign:"middle",overflow:"hidden",borderRadius:"var(--ds-border-radius, 3px)",aspectRatio:`var(${a}, ${n.wb})`,maxWidth:"100%"}),u=(0,o.iv)({boxShadow:"0 0 0 1px var(--ds-border-selected, #0C66E4)",outline:"none"}),h=(0,o.iv)({borderColor:`var(${l})`,borderStyle:"solid",borderRadius:`calc(var(${s}, ${n.BV}) * 2px)`,borderWidth:`calc(var(${s}, ${n.BV}) * 1px)`,boxSizing:"border-box"})},467921:(e,t,r)=>{r.d(t,{ZP:()=>o});const o=(0,r(969328).defineMessages)({layoutFixedWidth:{id:"fabric.editor.layoutFixedWidth",defaultMessage:"Back to center"},layoutStateFixedWidth:{id:"fabric.editor.layoutStateFixedWidth",defaultMessage:"Centered"},layoutWide:{id:"fabric.editor.layoutWide",defaultMessage:"Go wide"},layoutStateWide:{id:"fabric.editor.layoutStateWide",defaultMessage:"Wide"},layoutFullWidth:{id:"fabric.editor.layoutFullWidth",defaultMessage:"Go full width"},layoutStateFullWidth:{id:"fabric.editor.layoutStateFullWidth",defaultMessage:"Full width"},alignImageRight:{id:"fabric.editor.alignImageRight",defaultMessage:"Align right"},alignImageCenter:{id:"fabric.editor.alignImageCenter",defaultMessage:"Align center"},alignImageLeft:{id:"fabric.editor.alignImageLeft",defaultMessage:"Align left"},delete:{id:"fabric.editor.delete",defaultMessage:"Delete"},remove:{id:"fabric.editor.remove",defaultMessage:"Remove"},removeEmoji:{id:"fabric.editor.removeEmoji",defaultMessage:"Remove emoji"},visit:{id:"fabric.editor.visit",defaultMessage:"Open link in a new window"},inviteToEditButtonTitle:{id:"fabric.editor.editMode.inviteToEditButton.title",defaultMessage:"Invite to edit"},saveButton:{id:"fabric.editor.saveButton",defaultMessage:"Save"},cancelButton:{id:"fabric.editor.cancelButton",defaultMessage:"Cancel"},taskList:{id:"fabric.editor.tooltip.taskList",defaultMessage:"an action item"},bulletList:{id:"fabric.editor.tooltip.bulletList",defaultMessage:"a list"},nestedExpand:{id:"fabric.editor.tooltip.nestedExpand",defaultMessage:"a nested expand"},decisionList:{id:"fabric.editor.tooltip.decisionList",defaultMessage:"a decision list"},defaultBlockNode:{id:"fabric.editor.tooltip.defaultBlockNode",defaultMessage:"a block node"},panel:{id:"fabric.editor.tooltip.blockPanel",defaultMessage:"a panel"},blockquote:{id:"fabric.editor.blockquote",defaultMessage:"a quote"},timeUpdated:{id:"fabric.editor.time.updated",defaultMessage:"Updated"},timeViewed:{id:"fabric.editor.time.viewed",defaultMessage:"Viewed"},timeAgo:{id:"fabric.editor.time.ago",defaultMessage:"ago"},copyToClipboard:{id:"fabric.editor.copyToClipboard",defaultMessage:"Copy"},copiedToClipboard:{id:"fabric.editor.copiedToClipboard",defaultMessage:"Copied!"}})},991071:(e,t,r)=>{r.d(t,{x:()=>o});const o=(0,r(969328).defineMessages)({unsupportedInlineContent:{id:"fabric.editor.unsupportedInlineContent",defaultMessage:"Unsupported content"},unsupportedBlockContent:{id:"fabric.editor.unsupportedBlockContent",defaultMessage:"This editor does not support displaying this content"},unsupportedContentTooltip:{id:"fabric.editor.unsupportedContentTooltip",defaultMessage:"Content is not available in this editor, this will be preserved when you edit and save"}})},659215:(e,t,r)=>{r.d(t,{O:()=>i});function o(){const e=globalThis,t=e.MICROS_PERIMETER||e.UNSAFE_ATL_CONTEXT_BOUNDARY;if(t)return"fedramp-moderate"===t;const r=e.location?.hostname?.match(/atlassian-us-gov-mod\.(com|net)|atlassian-us-gov\.(com|net)|atlassian-fex\.(com|net)|atlassian-stg-fedm\.(com|net)/);return!!r&&r.length>0}const n=(e,t)=>(e.request&&delete e.request.url,e),i=async(e,t)=>{try{0;const{BrowserClient:i,defaultIntegrations:a,getCurrentHub:s}=await Promise.all([r.e(2457),r.e(51684),r.e(61761)]).then(r.bind(r,501350)),{ExtraErrorData:l}=await Promise.all([r.e(2457),r.e(76211)]).then(r.bind(r,5827)),d=new i({dsn:o()?void 0:"https://0b10c8e02fb44d8796c047b102c9bee8@o55978.ingest.sentry.io/4505129224110080",release:"editor-common@0.0.0-use.local",environment:"production",ignoreErrors:[/^network error/i,/^network failure/i,"TypeError: Failed to fetch","ResizeObserver loop limit exceeded",/ResizeObserver loop completed with undelivered notifications/],autoSessionTracking:!1,integrations:e=>[...a.filter((({name:e})=>"Breadcrumbs"!==e)),new l],beforeSend:n}),c=s();return c.bindClient(d),c.withScope((r=>{r.setTags({"jira-bundler":window.BUNDLER_VERSION,"jira-variant":window.BUILD_VARIANT,"jira-release":window.BUILD_KEY,"confluence-frontend-version":window.__buildInfo?.FRONTEND_VERSION,...t}),r.clearBreadcrumbs(),c.captureException(e)})),d.close()}catch(i){}}},714451:(e,t,r)=>{r.d(t,{I:()=>d,W:()=>c});var o=r(396009),n=r.n(o),i=r(179857),a=r.n(i);const s={};function l(e,t,r){return Boolean("string"==typeof t&&r?.includes(e))}function d(e,t){return e?Object.entries(e).filter((e=>"boolean"==typeof e[1]||!(!l(n()(e[0]),e[1],t?.objectFlagKeys)||!function(e){try{const t=JSON.parse(e);return"object"==typeof t&&null!==t}catch(t){return!1}}(e[1])))).filter((([e])=>a()(e)===e)).map((([e,t])=>[n()(e),t])).reduce(((e,[r,o])=>(l(r,o,t?.objectFlagKeys)&&(e[r]=JSON.parse(o)),"boolean"==typeof o&&(e[r]=o),e)),{}):s}function c(e){return Object.keys(e).filter((t=>!0===e[t]))}},704243:(e,t,r)=>{r.d(t,{H0:()=>a,MZ:()=>i,NY:()=>l,Xf:()=>s});var o=r(134399);const n=new Map;function i(e){(0,o.D4)()&&(performance.mark(`${e}::start`),n.set(e,performance.now()))}function a(e,t){if(!(0,o.D4)())return;performance.mark(`${e}::end`);const r=t?n.get(e):void 0;try{performance.measure(e,`${e}::start`,`${e}::end`)}catch(i){}finally{if(t){const o=performance.getEntriesByName(e).pop();o?t(o.duration,o.startTime):r&&t(performance.now()-r,r)}s(e)}}function s(e){(0,o.D4)()&&(n.delete(e),performance.clearMarks(`${e}::start`),performance.clearMarks(`${e}::end`),performance.clearMeasures(e))}function l(e){return!!(0,o.D4)()&&void 0!==n.get(e)}},983920:(e,t,r)=>{r.d(t,{Z:()=>n});var o=r(256666);class n{constructor(){(0,o.Z)(this,"providers",new Map),(0,o.Z)(this,"subscribers",new Map)}static create(e){const t=new n;return Object.keys(e).forEach((r=>{t.setProvider(r,e[r])})),t}destroy(){this.providers.clear(),this.subscribers.clear()}isEmpty(){return!this.providers.size&&!this.subscribers.size}setProvider(e,t){this.providers.get(e)!==t&&(void 0!==t?this.providers.set(e,t):this.providers.delete(e),this.notifyUpdated(e,t))}removeProvider(e){this.providers.delete(e),this.notifyUpdated(e)}subscribe(e,t){const r=this.subscribers.get(e)||[];r.push(t),this.subscribers.set(e,r);const o=this.providers.get(e);return o&&t(e,o),o}unsubscribe(e,t){const r=this.subscribers.get(e);if(!r)return;const o=r.indexOf(t);-1!==o&&r.splice(o,1),0===r.length?this.subscribers.delete(e):this.subscribers.set(e,r)}unsubscribeAll(e){this.subscribers.get(e)&&this.subscribers.delete(e)}hasProvider(e){return this.providers.has(e)}notifyUpdated(e,t){const r=this.subscribers.get(e);r&&r.forEach((r=>{r(e,t)}))}}},427319:(e,t,r)=>{r.d(t,{S:()=>i});var o=r(256666),n=r(202784);class i extends n.PureComponent{constructor(e){super(e),(0,o.Z)(this,"mounted",!1),(0,o.Z)(this,"handleProviderIfMounted",((e,t)=>{this.mounted&&this.handleProvider(e,t)})),(0,o.Z)(this,"handleProvider",((e,t)=>{this.setState((({providers:r})=>({providers:{...r,[e]:t}})))})),this.mounted=!1;const t={};this.props.providers.forEach((r=>{const o=e.providerFactory.subscribe(r,this.handleProviderIfMounted);t[r]=o})),this.state={providers:t}}componentDidMount(){this.mounted=!0}componentWillUnmount(){const{providers:e,providerFactory:t}=this.props;e.forEach((e=>{t.unsubscribe(e,this.handleProvider)}))}render(){const{state:e,props:t}=this,{renderNode:r}=t;return r(e.providers)}}(0,o.Z)(i,"displayName","WithProviders")},201617:(e,t,r)=>{r.d(t,{Lj:()=>d,_L:()=>c,qH:()=>a,qK:()=>l});var o=r(728165),n=r(54217);const i="ak-editor-annotation",a={focus:`${i}-focus`,blur:`${i}-blur`,draft:`${i}-draft`,hover:`${i}-hover`},s="ak-editor-block-annotation",l={focus:`${s}-focus`,blur:`${s}-blur`,draft:`${s}-draft`},d=()=>(0,n.fg)("editor_inline_comments_on_inline_nodes")?{common:{borderBottom:"2px solid transparent",cursor:"pointer",padding:"1px 0 2px","&:has(.card), &:has([data-inline-card])":(0,n.fg)("annotations_align_editor_and_renderer_styles")?{padding:"5px 0 3px 0"}:{paddingTop:"4px",border:"none",boxShadow:"0 2px 0 0 var(--ds-border-accent-yellow, #B38600)"},"&:has(.date-lozenger-container)":{paddingTop:"2px"}},focus:(0,o.iv)({background:"var(--ds-background-accent-yellow-subtlest-pressed, #F5CD47)",borderBottomColor:"var(--ds-border-accent-yellow, #B38600)",boxShadow:"var(--ds-shadow-overlay, 0px 8px 12px #091E4226, 0px 0px 1px #091E424f)"}),blur:(0,o.iv)({background:"var(--ds-background-accent-yellow-subtlest, #FFF7D6)",borderBottomColor:"var(--ds-border-accent-yellow, #B38600)"}),hover:(0,o.iv)({background:"var(--ds-background-accent-yellow-subtlest-hovered, #F8E6A0)",borderBottomColor:"var(--ds-border-accent-yellow, #B38600)",boxShadow:"var(--ds-shadow-overlay, 0px 8px 12px #091E4226, 0px 0px 1px #091E424f)"})}:{focus:(0,o.iv)({background:"var(--ds-background-accent-yellow-subtler, #F8E6A0)",borderBottom:"2px solid var(--ds-border-accent-yellow, #B38600)",boxShadow:"var(--ds-shadow-overlay, 0px 8px 12px #091E4226, 0px 0px 1px #091E424f)",cursor:"pointer"}),blur:(0,o.iv)({background:"var(--ds-background-accent-yellow-subtlest, #FFF7D6)",borderBottom:"2px solid var(--ds-border-accent-yellow, #B38600)",cursor:"pointer"})},c=()=>(0,n.fg)("editor_inline_comments_on_inline_nodes")?o.iv`
				.ProseMirror {
					.${a.blur},
						.${a.focus},
						.${a.draft} {
						${d().common};
					}

					.${a.focus} {
						${d().focus};
					}

					.${a.draft} {
						${d().focus};
						cursor: initial;
					}

					.${a.blur} {
						${d().blur};
					}
					.${a.hover} {
						${d().common};
						${d().hover};
					}
				}
			`:o.iv`
				.ProseMirror {
					.${a.focus} {
						${d().focus};
					}

					.${a.draft} {
						${d().focus};
						cursor: initial;
					}

					.${a.blur} {
						${d().blur};
					}
				}
			`},560175:(e,t,r)=>{r.d(t,{F:()=>n});var o=r(728165);const n=()=>(0,o.iv)({".fabric-background-color-mark":{backgroundColor:"var(--custom-palette-color, inherit)",borderRadius:"2px",paddingTop:"1px",paddingBottom:"2px",boxDecorationBreak:"clone"},"a .fabric-background-color-mark":{backgroundColor:"unset"},".fabric-background-color-mark .ak-editor-annotation":{backgroundColor:"unset"}})},322318:(e,t,r)=>{r.d(t,{U:()=>o});const o=r(728165).iv`
	/**
   * We need to remove margin-top from first item
   * inside doc, tableCell, tableHeader, blockquote, etc.
   */
	*:not(.fabric-editor-block-mark) >,
  /* For nested block marks apart from those with indentation mark */
  *:not(.fabric-editor-block-mark) >
    div.fabric-editor-block-mark:first-of-type
    /* Do not remove the margin top for nodes inside indentation marks */
      :not(.fabric-editor-indentation-mark)
    /* Do not remove the margin top for nodes inside alignment marks */
      :not(.fabric-editor-alignment),
  // If first element inside a block node has alignment mark, then remove the margin-top
  .fabric-editor-alignment:first-of-type:first-child,
  // If first document element has indentation mark remove margin-top
  .ProseMirror .fabric-editor-indentation-mark:first-of-type:first-child {
		p,
		h1,
		h2,
		h3,
		h4,
		h5,
		h6,
		.heading-wrapper {
			:first-child:not(style),
			style:first-child + * {
				margin-top: 0;
			}
		}
	}
`},633215:(e,t,r)=>{r.d(t,{V:()=>a});var o=r(728165),n=r(700335),i=r(46116);const a=(0,o.iv)({"& blockquote":{boxSizing:"border-box",color:"inherit",width:"100%",display:"inline-block",paddingLeft:"var(--ds-space-200, 16px)",borderLeft:"2px solid var(--ds-border, #091E4224)",margin:`${n.zH} 0 0 0`,marginRight:0,"[dir='rtl'] &":{paddingLeft:0,paddingRight:"var(--ds-space-200, 16px)"},"&:first-child":{marginTop:0},"&::before":{content:"''"},"&::after":{content:"none"},"& p":{display:"block"},"& table, & table:last-child":{display:"inline-table"},"> .code-block:last-child, >.mediaSingleView-content-wrap:last-child, >.mediaGroupView-content-wrap:last-child":{display:"block"},"> .extensionView-content-wrap:last-child":{display:`${(0,i.U)("platform_editor_nested_non_bodied_macros","test")}`?"block":"inline-block"}}})},610863:(e,t,r)=>{r.d(t,{AG:()=>l,Hk:()=>s,zq:()=>a});var o=r(728165),n=r(700335),i=r(197571);const a={CODEBLOCK_CONTAINER:"code-block",CODEBLOCK_START:"code-block--start",CODEBLOCK_END:"code-block--end",CODEBLOCK_CONTENT_WRAPPER:"code-block-content-wrapper",CODEBLOCK_LINE_NUMBER_GUTTER:"line-number-gutter",CODEBLOCK_CONTENT:"code-content",DS_CODEBLOCK:"[data-ds--code--code-block]",CODEBLOCK_CONTENT_WRAPPED:"code-content--wrapped",CODEBLOCK_CONTAINER_LINE_NUMBER_WIDGET:"code-content__line-number--wrapped"},s=()=>o.iv`
	.${a.CODEBLOCK_CONTENT_WRAPPED}
		> .${a.CODEBLOCK_CONTENT_WRAPPER}
		> .${a.CODEBLOCK_CONTENT} {
		margin-right: ${"var(--ds-space-100, 8px)"};

		code {
			display: block;
			word-break: break-word;
			white-space: pre-wrap;
		}
	}

	.${a.CODEBLOCK_CONTENT_WRAPPER}
		> .${a.CODEBLOCK_CONTENT} {
		display: flex;
		flex: 1;

		code {
			flex-grow: 1;

			white-space: pre;
		}
	}

	.${a.CODEBLOCK_CONTAINER} {
		position: relative;
		background-color: ${"var(--ds-surface-raised, #FFFFFF)"};
		border-radius: ${"var(--ds-border-radius, 3px)"};
		margin: ${n.zH} 0 0 0;
		font-family: ${n.zd};
		min-width: ${n.cw}px;
		cursor: pointer;
		clear: both;

		--ds--code--bg-color: transparent;

		.code-block-gutter-pseudo-element::before {
			content: attr(data-label);
		}

		/* This is necessary to allow for arrow key navigation in/out of code blocks in Firefox. */
		white-space: normal;

		.${a.CODEBLOCK_START} {
			position: absolute;
			visibility: hidden;
			height: 1.5rem;
			top: 0px;
			left: 0px;
		}

		.${a.CODEBLOCK_END} {
			position: absolute;
			visibility: hidden;
			height: 1.5rem;
			bottom: 0px;
			right: 0px;
		}

		.${a.CODEBLOCK_CONTENT_WRAPPER} {
			position: relative;
			background-color: ${"var(--ds-background-neutral, #091E420F)"};
			display: flex;
			border-radius: ${"var(--ds-border-radius, 3px)"};
			width: 100%;
			counter-reset: line;
			overflow-x: auto;

			background-image: ${(0,i.u)({leftCoverWidth:"var(--ds-space-300, 24px)"})};

			background-repeat: no-repeat;
			background-attachment: local, local, local, local, scroll, scroll, scroll, scroll;
			background-size:
				${"var(--ds-space-300, 24px)"} 100%,
				${"var(--ds-space-300, 24px)"} 100%,
				${"var(--ds-space-100, 8px)"} 100%,
				${"var(--ds-space-100, 8px)"} 100%,
				${"var(--ds-space-100, 8px)"} 100%,
				1px 100%,
				${"var(--ds-space-100, 8px)"} 100%,
				1px 100%;
			background-position:
				0 0,
				0 0,
				100% 0,
				100% 0,
				100% 0,
				100% 0,
				0 0,
				0 0;

			/* Be careful if refactoring this; it is needed to keep arrow key navigation in Firefox consistent with other browsers. */
			overflow-y: hidden;
		}

		.${a.CODEBLOCK_LINE_NUMBER_GUTTER} {
			background-color: ${"var(--ds-background-neutral, #091E420F)"};
			position: relative;
			width: var(--lineNumberGutterWidth, 2rem);
			padding: ${"var(--ds-space-100, 8px)"};
			flex-shrink: 0;
			font-size: ${(0,n.Gh)(14)};
			box-sizing: content-box;
		}

		// This is a fix of marker of list item with code block.
		// The list item marker in Chrome is aligned by the baseline of the text,
		// that's why we need to add a text (content: "1") to the line number gutter to align
		// the list item marker with the text.
		// Without it, the list item marker will be aligned by the bottom of the code block.
		.${a.CODEBLOCK_LINE_NUMBER_GUTTER}::before {
			content: '1';
			visibility: hidden;
			font-size: ${(0,n.Gh)(14)};
			line-height: 1.5rem;
		}

		.${a.CODEBLOCK_CONTENT} {
			code {
				tab-size: 4;
				cursor: text;
				color: ${"var(--ds-text, #172B4D)"};
				border-radius: ${"var(--ds-border-radius, 3px)"};
				margin: ${"var(--ds-space-100, 8px)"};
				font-size: ${(0,n.Gh)(14)};
				line-height: 1.5rem;
			}
		}

		.${a.CODEBLOCK_CONTAINER_LINE_NUMBER_WIDGET} {
			pointer-events: none;
			user-select: none;
			width: var(--lineNumberGutterWidth, 2rem);
			left: 0;
			position: absolute;
			font-size: ${(0,n.Gh)(14)};
			padding: 0px ${"var(--ds-space-100, 8px)"};
			line-height: 1.5rem;
			text-align: right;
			color: ${"var(--ds-text-subtlest, #626F86)"};
			box-sizing: content-box;
		}
	}
`,l=o.iv`
	::before {
		content: ' ';
		line-height: ${n.pt};
	}

	> p:first-child,
	> .code-block:first-child,
	> .ProseMirror-gapcursor:first-child + .code-block {
		margin-top: -${n.pt}em !important;
	}
`},146840:(e,t,r)=>{r.d(t,{V:()=>i});var o=r(728165),n=r(875344);const i=()=>(0,o.iv)({".code":{"--ds--code--bg-color":"var(--ds-background-neutral, #091E420F)",...(0,n.HX)()}})},471046:(e,t,r)=>{r.d(t,{DN:()=>i,Rz:()=>s,V5:()=>a});var o=r(728165),n=r(700335);const i=(0,o.iv)({"[data-layout-section]":{position:"relative",display:"flex",flexDirection:"row","& > *":{flex:1,minWidth:0},"& > .unsupportedBlockView-content-wrap":{minWidth:"initial"},[`@media screen and (max-width: ${n.Kv}px)`]:{flexDirection:"column"}}}),a=(0,o.iv)({"[data-layout-section]":{display:"flex",flexDirection:"row",gap:"var(--ds-space-100, 8px)","& > *":{flex:1,minWidth:0},"& > .unsupportedBlockView-content-wrap":{minWidth:"initial"}},".layout-section-container":{containerType:"inline-size",containerName:"layout-area"}}),s=(0,o.iv)({".layout-section-container":{"[data-layout-section]":{gap:"var(--ds-space-600, 48px)","@container layout-area (max-width:629px)":{flexDirection:"column",gap:"var(--ds-space-400, 32px)"}}}})},948090:(e,t,r)=>{r.d(t,{B:()=>i,r:()=>n});var o=r(728165);const n={DATE_WRAPPER:"date-lozenger-container",DATE_CONTAINER:"dateView-content-wrap"},i=(0,o.iv)({[`.${n.DATE_WRAPPER} span`]:{whiteSpace:"unset"}})},489703:(e,t,r)=>{r.d(t,{E:()=>a});var o=r(728165),n=r(54217),i=r(490395);const a=e=>(0,n.fg)("platform_editor_typography_ugc")?(0,o.iv)({"& h1":{font:(0,i.Z)("editor.font.heading.h1"),marginBottom:0,marginTop:"1.45833em","& strong":{fontWeight:(0,i.Z)("editor.font.weight.heading.h1.bold")},"&::before":{}},"& h2":{font:(0,i.Z)("editor.font.heading.h2"),marginTop:"1.4em",marginBottom:0,"& strong":{fontWeight:(0,i.Z)("editor.font.weight.heading.h1.bold")}},"& h3":{font:(0,i.Z)("editor.font.heading.h3"),marginTop:"1.31249em",marginBottom:0,"& strong":{fontWeight:(0,i.Z)("editor.font.weight.heading.h1.bold")}},"& h4":{font:(0,i.Z)("editor.font.heading.h4"),marginTop:"1.25em","& strong":{fontWeight:(0,i.Z)("editor.font.weight.heading.h1.bold")}},"& h5":{font:(0,i.Z)("editor.font.heading.h5"),marginTop:"1.45833em",textTransform:"none","& strong":{fontWeight:(0,i.Z)("editor.font.weight.heading.h1.bold")}},"& h6":{font:(0,i.Z)("editor.font.heading.h6"),marginTop:"1.59091em",textTransform:"none","& strong":{fontWeight:(0,i.Z)("editor.font.weight.heading.h1.bold")}},".fabric-editor-block-mark.fabric-editor-alignment:not(:first-child)":{"> h1:first-child":{marginTop:"1.667em"}," > h2:first-child":{marginTop:"1.8em"},"> h3:first-child":{marginTop:"2em"},"> h4:first-child":{marginTop:"1.357em"},"> h5:first-child":{marginTop:"1.667em"},"> h6:first-child":{marginTop:"1.455em"}},".ProseMirror-gapcursor:first-child + .fabric-editor-block-mark.fabric-editor-alignment, .ProseMirror-widget:first-child + .fabric-editor-block-mark.fabric-editor-alignment, .ProseMirror-widget:first-child + .ProseMirror-widget:nth-child(2) + .fabric-editor-block-mark.fabric-editor-alignment":{"> :is(h1, h2, h3, h4, h5, h6):first-child":{marginTop:"0"}}}):(0,o.iv)({"& h1":{fontSize:24/14+"em",fontStyle:"inherit",lineHeight:28/24,color:"var(--ds-text, #172B4D)",fontWeight:"var(--ds-font-weight-medium, 500)",letterSpacing:"-0.01em",marginBottom:0,marginTop:"1.667em"},"& h2":{fontSize:20/14+"em",fontStyle:"inherit",lineHeight:1.2,color:"var(--ds-text, #172B4D)",fontWeight:"var(--ds-font-weight-medium, 500)",letterSpacing:"-0.008em",marginTop:"1.8em",marginBottom:0},"& h3":{fontSize:16/14+"em",fontStyle:"inherit",lineHeight:1.25,color:"var(--ds-text, #172B4D)",fontWeight:"var(--ds-font-weight-semibold, 600)",letterSpacing:"-0.006em",marginTop:"2em",marginBottom:0},"& h4":{fontSize:"1em",fontStyle:"inherit",lineHeight:16/14,color:"var(--ds-text, #172B4D)",fontWeight:"var(--ds-font-weight-semibold, 600)",letterSpacing:"-0.003em",marginTop:"1.357em"},"& h5":{fontSize:12/14+"em",fontStyle:"inherit",lineHeight:16/12,color:"var(--ds-text, #172B4D)",fontWeight:"var(--ds-font-weight-semibold, 600)",marginTop:"1.667em",textTransform:"none"},"& h6":{fontSize:11/14+"em",fontStyle:"inherit",lineHeight:16/11,color:"var(--ds-text-subtlest, #626F86)",fontWeight:"var(--ds-font-weight-bold, 700)",marginTop:"1.455em",textTransform:"none"},".fabric-editor-block-mark.fabric-editor-alignment:not(:first-child)":{"> h1:first-child":{marginTop:"1.667em"}," > h2:first-child":{marginTop:"1.8em"},"> h3:first-child":{marginTop:"2em"},"> h4:first-child":{marginTop:"1.357em"},"> h5:first-child":{marginTop:"1.667em"},"> h6:first-child":{marginTop:"1.455em"}},".ProseMirror-gapcursor:first-child + .fabric-editor-block-mark.fabric-editor-alignment, .ProseMirror-widget:first-child + .fabric-editor-block-mark.fabric-editor-alignment, .ProseMirror-widget:first-child + .ProseMirror-widget:nth-child(2) + .fabric-editor-block-mark.fabric-editor-alignment":{"> :is(h1, h2, h3, h4, h5, h6):first-child":{marginTop:"0"}}})},94951:(e,t,r)=>{r.d(t,{x:()=>o});const o=(0,r(728165).iv)({".fabric-editor-indentation-mark":{"&[data-level='1']":{marginLeft:"30px"},"&[data-level='2']":{marginLeft:"60px"},"&[data-level='3']":{marginLeft:"90px"},"&[data-level='4']":{marginLeft:"120px"},"&[data-level='5']":{marginLeft:"150px"},"&[data-level='6']":{marginLeft:"180px"}}})},451825:(e,t,r)=>{r.d(t,{U:()=>o,r:()=>n});const o=8,n=1.5*o},649512:(e,t,r)=>{r.d(t,{Xo:()=>u,aP:()=>p,cm:()=>s});var o=r(728165),n=r(115012),i=r(184952),a=r(622779);const s=24;var l=function(e){return e.ITEM_COUNTER_PADDING="--ed--list--item-counter--padding",e}(l||{});const d=e=>{let t="2.385ch";if(e>=3){t=`calc(${e+1}ch - ${2}px)`}return t},c=e=>Object.entries(e).reduce(((e,[t,r])=>`${e}${t}:${r};`),"");function p(e,t){const r={[l.ITEM_COUNTER_PADDING]:d(e)};return"string"===t?c(r):r}const u=o.iv`
	/* =============== INDENTATION SPACING ========= */

	ul,
	ol {
		box-sizing: border-box;
		padding-left: var(${l.ITEM_COUNTER_PADDING}, ${s}px);

		/*
    Firefox does not handle empty block element inside li tag.
    If there is not block element inside li tag,
      then firefox sets inherited height to li
    However, if there is any block element and if it's empty
      (or has empty inline element) then
    firefox sets li tag height to zero.
    More details at
    https://product-fabric.atlassian.net/wiki/spaces/~455502413/pages/3149365890/ED-14110+Investigation
    */
		li p:empty,
		li p > span:empty {
			${a.X.gecko?"display: inline-block;":""}
		}
	}

	${n.Us}, ${i.T} {
		/*
      Ensures list item content adheres to the list's margin instead
      of filling the entire block row. This is important to allow
      clicking interactive elements which are floated next to a list.

      For some history and context on this block, see PRs related to tickets.:
      @see ED-6551 - original issue.
      @see ED-7015 - follow up issue.
      @see ED-7447 - flow-root change.

      We use 'display: table' (old clear fix / new block formatting context hack)
      for older browsers and 'flow-root' for modern browsers.

      @see https://css-tricks.com/display-flow-root/
    */
		// For older browsers the do not support flow-root.
		/* stylelint-disable declaration-block-no-duplicate-properties */
		display: table;
		display: flow-root;
		/* stylelint-enable declaration-block-no-duplicate-properties */
	}

	/* =============== INDENTATION AESTHETICS ========= */

	/**
        We support nested lists up to six levels deep.
    **/

	/* LEGACY LISTS */

	ul,
	ul ul ul ul {
		list-style-type: disc;
	}

	ul ul,
	ul ul ul ul ul {
		list-style-type: circle;
	}

	ul ul ul,
	ul ul ul ul ul ul {
		list-style-type: square;
	}

	ol,
	ol ol ol ol {
		list-style-type: decimal;
	}
	ol ol,
	ol ol ol ol ol {
		list-style-type: lower-alpha;
	}
	ol ol ol,
	ol ol ol ol ol ol {
		list-style-type: lower-roman;
	}

	/* PREDICTABLE LISTS */

	ol[data-indent-level='1'],
	ol[data-indent-level='4'] {
		list-style-type: decimal;
	}

	ol[data-indent-level='2'],
	ol[data-indent-level='5'] {
		list-style-type: lower-alpha;
	}

	ol[data-indent-level='3'],
	ol[data-indent-level='6'] {
		list-style-type: lower-roman;
	}

	ul[data-indent-level='1'],
	ul[data-indent-level='4'] {
		list-style-type: disc;
	}

	ul[data-indent-level='2'],
	ul[data-indent-level='5'] {
		list-style-type: circle;
	}

	ul[data-indent-level='3'],
	ul[data-indent-level='6'] {
		list-style-type: square;
	}
`},602044:(e,t,r)=>{r.d(t,{Gv:()=>a,I:()=>i,vV:()=>s});var o=r(728165),n=r(700335);const i="rich-media-item",a=(0,o.iv)({[`li .${i}`]:{margin:0},"&.ua-chrome li > .mediaSingleView-content-wrap::before":{content:"''",display:"block",height:0},"&.ua-firefox":{".mediaSingleView-content-wrap":{userSelect:"none"},".captionView-content-wrap":{userSelect:"text"}},".mediaSingleView-content-wrap[layout='center']":{clear:"both"},[`table .${i}`]:{marginTop:"var(--ds-space-150, 12px)",marginBottom:"var(--ds-space-150, 12px)",clear:"both","&.image-wrap-left[data-layout], &.image-wrap-right[data-layout]":{clear:"none","&:first-child":{marginTop:"var(--ds-space-150, 12px)"}}},[`.${i}.image-wrap-right + .${i}.image-wrap-left`]:{clear:"both"},[`.${i}.image-wrap-left + .${i}.image-wrap-right, .${i}.image-wrap-right + .${i}.image-wrap-left, .${i}.image-wrap-left + .${i}.image-wrap-left, .${i}.image-wrap-right + .${i}.image-wrap-right`]:{marginRight:0,marginLeft:0},"@media all and (max-width: 410px)":{"div.mediaSingleView-content-wrap[layout='wrap-left'], div.mediaSingleView-content-wrap[data-layout='wrap-left'], div.mediaSingleView-content-wrap[layout='wrap-right'], div.mediaSingleView-content-wrap[data-layout='wrap-right']":{float:"none",overflow:"auto",margin:"var(--ds-space-150, 12px) 0"}}}),s=(0,o.iv)({[`li .${i}`]:{margin:0},"&.ua-chrome li > .mediaSingleView-content-wrap::before":{content:"''",display:"block",height:0},"&.ua-firefox":{".mediaSingleView-content-wrap":{userSelect:"none"},".captionView-content-wrap":{userSelect:"text"}},".mediaSingleView-content-wrap[layout^='wrap-']":{position:"relative",zIndex:n.zG},".mediaSingleView-content-wrap[layout='center']":{clear:"both"},[`table .${i}`]:{marginTop:"var(--ds-space-150, 12px)",marginBottom:"var(--ds-space-150, 12px)",clear:"both","&.image-wrap-left[data-layout], &.image-wrap-right[data-layout]":{clear:"none","&:first-child":{marginTop:"var(--ds-space-150, 12px)"}}},[`.${i}.image-wrap-right + .${i}.image-wrap-left`]:{clear:"both"},[`.${i}.image-wrap-left + .${i}.image-wrap-right, .${i}.image-wrap-right + .${i}.image-wrap-left, .${i}.image-wrap-left + .${i}.image-wrap-left, .${i}.image-wrap-right + .${i}.image-wrap-right`]:{marginRight:0,marginLeft:0},"@media all and (max-width: 410px)":{"div.mediaSingleView-content-wrap[layout='wrap-left'], div.mediaSingleView-content-wrap[data-layout='wrap-left'], div.mediaSingleView-content-wrap[layout='wrap-right'], div.mediaSingleView-content-wrap[data-layout='wrap-right']":{float:"none",overflow:"auto",margin:"var(--ds-space-150, 12px) 0"}}})},276865:(e,t,r)=>{r.d(t,{o:()=>s});var o=r(728165),n=r(700335),i=r(54217),a=r(490395);const s=e=>(0,i.fg)("platform_editor_typography_ugc")?(0,o.iv)({"& p":{font:(0,a.Z)("editor.font.body"),marginTop:n.zH,marginBottom:0}}):(0,o.iv)({"& p":{fontSize:"1em",lineHeight:n.pt,fontWeight:"var(--ds-font-weight-regular, 400)",marginTop:n.zH,marginBottom:0,letterSpacing:"-0.005em"}})},638252:(e,t,r)=>{r.d(t,{x:()=>i});var o=r(728165),n=r(700335);const i=()=>(0,o.iv)({"& hr":{border:"none",backgroundColor:"var(--ds-border, #091E4224)",margin:`${n.pt}em 0`,height:"2px",borderRadius:"1px"}})},221127:(e,t,r)=>{r.d(t,{B:()=>s});var o=r(728165),n=r(700335),i=r(311849),a=r(876454);const s=(0,o.iv)({[`& .${i.$.RIGHT_SHADOW}::before, .${i.$.RIGHT_SHADOW}::after, .${i.$.LEFT_SHADOW}::before, .${i.$.LEFT_SHADOW}::after`]:{display:"none",position:"absolute",pointerEvents:"none",zIndex:n.yV,width:"8px",content:"''",height:"calc(100%)"},[`& .${i.$.RIGHT_SHADOW}, .${i.$.LEFT_SHADOW}`]:{position:"relative"},[`& .${i.$.LEFT_SHADOW}::before`]:{background:"linear-gradient( to left, transparent 0, var(--ds-shadow-overflow-spread, #091e4229) 140% ), linear-gradient( to right, var(--ds-shadow-overflow-perimeter, #091e421f) 0px, transparent 1px )",top:"0px",left:0,display:"block"},[`& .${i.$.RIGHT_SHADOW}::after`]:{background:"linear-gradient( to right, transparent 0, var(--ds-shadow-overflow-spread, #091e4229) 140% ), linear-gradient( to left, var(--ds-shadow-overflow-perimeter, #091e421f) 0px, transparent 1px )",right:"0px",top:"0px",display:"block"},[`& .${a.S4.SENTINEL_LEFT}`]:{height:"100%",width:"0px",minWidth:"0px"},[`& .${a.S4.SENTINEL_RIGHT}`]:{height:"100%",width:"0px",minWidth:"0px"}})},305978:(e,t,r)=>{r.d(t,{AX:()=>a,U_:()=>i,ju:()=>n});var o=r(700335);const n={INLINE_CARD_CONTAINER:"inlineCardView-content-wrap",BLOCK_CARD_CONTAINER:"blockCardView-content-wrap",EMBED_CARD_CONTAINER:"embedCardView-content-wrap",DATASOURCE_CONTAINER:"datasourceView-content-wrap",LOADER_WRAPPER:"loader-wrapper"},i=`\n  .${n.BLOCK_CARD_CONTAINER} {\n    display: block;\n    margin: ${o.zH} 0 0;\n    max-width: 760px;\n  }\n`,a=()=>`\n  .${n.BLOCK_CARD_CONTAINER} {\n    display: block;\n    margin: ${o.zH} 0 0;\n    max-width: 760px;\n  }\n\n  .${n.LOADER_WRAPPER} {\n    /* EDM-11991: Fix list plugin adding padding to ADS AvatarGroup start */\n    ul, ol {\n      padding-left: inherit;\n    }\n    /* EDM-11991: Fix list plugin add padding to ADS AvatarGroup end */\n  }\n`},822278:(e,t,r)=>{r.d(t,{Up:()=>y,WM:()=>C,Ok:()=>v,kB:()=>g,uq:()=>w,w0:()=>m,MZ:()=>h,tB:()=>f,Xf:()=>b,nP:()=>k});var o=r(728165),n=r(226041),i=r(700335),a=r(197571),s=r(54217),l=r(46116),d=r(622779),c=r(610863),p=r(751744);const u=()=>(0,o.iv)((()=>{let e="";return n.XX.forEach(((t,r)=>{const o=(0,p.ES)(t);o&&(e+=`\n        td[colorname='${r}' i],\n        th[colorname='${r}' i] {\n          background-color: ${o} !important;\n        }\n      `)})),e})()),h=24,f=14,m=8,g=48,b=140,v=1,w=8,y={TABLE_CONTAINER:`${n.Yf}-container`,TABLE_NODE_WRAPPER:`${n.Yf}-wrapper`,TABLE_LEFT_SHADOW:`${n.Yf}-with-left-shadow`,TABLE_RIGHT_SHADOW:`${n.Yf}-with-right-shadow`,TABLE_STICKY_SHADOW:`${n.Yf}-sticky-shadow`,TABLE_STICKY_WRAPPER:`${n.Yf}-sticky-wrapper`,TABLE_STICKY_SCROLLBAR_CONTAINER:`${n.Yf}-sticky-scrollbar-container`,TABLE_STICKY_SENTINEL_TOP:`${n.Yf}-sticky-sentinel-top`,TABLE_STICKY_SENTINEL_BOTTOM:`${n.Yf}-sticky-sentinel-bottom`,TABLE_STICKY_SCROLLBAR_SENTINEL_TOP:`${n.Yf}-sticky-scrollbar-sentinel-top`,TABLE_STICKY_SCROLLBAR_SENTINEL_BOTTOM:`${n.Yf}-sticky-scrollbar-sentinel-bottom`,TABLE_SHADOW_SENTINEL_LEFT:`${n.Yf}-shadow-sentinel-left`,TABLE_SHADOW_SENTINEL_RIGHT:`${n.Yf}-shadow-sentinel-right`,TABLE_CELL_NODEVIEW_CONTENT_DOM:n.Z4,TABLE_CELL_WRAPPER:n.fY,TABLE_HEADER_CELL_WRAPPER:n.Vz,TABLE_ROW_CONTROLS_WRAPPER:`${n.Yf}-row-controls-wrapper`,TABLE_COLUMN_CONTROLS_DECORATIONS:`${n.Yf}-column-controls-decoration`,TABLE_RESIZER_CONTAINER:`${n.Yf}-resizer-container`},k=()=>o.iv`
	${u()}
	.${y.TABLE_CONTAINER} {
		position: relative;
		margin: 0 auto ${"var(--ds-space-200, 16px)"};
		box-sizing: border-box;

		/**
     * Fix block top alignment inside table cells.
     */
		.decisionItemView-content-wrap:first-of-type > div {
			margin-top: 0;
		}
	}
	.${y.TABLE_CONTAINER}[data-number-column='true'] {
		padding-left: ${i.XV-1}px;
		clear: both;
	}

	.${y.TABLE_RESIZER_CONTAINER} {
		will-change: width, margin-left;
	}

	.${y.TABLE_RESIZER_CONTAINER} table {
		will-change: width;
	}

	.${y.TABLE_NODE_WRAPPER} > table {
		margin: ${"var(--ds-space-300, 24px)"} 0 0 0;
	}

	.${y.TABLE_CONTAINER} > table,
	.${y.TABLE_STICKY_WRAPPER} > table {
		margin: ${"var(--ds-space-300, 24px)"} ${"var(--ds-space-100, 8px)"} 0 0;
	}

	/* avoid applying styles to nested tables (possible via extensions) */
	.${y.TABLE_CONTAINER} > table,
	.${y.TABLE_NODE_WRAPPER} > table,
	.${y.TABLE_STICKY_WRAPPER} > table {
		border-collapse: collapse;
		border: ${v}px solid
			${"var(--ds-background-accent-gray-subtler, #DCDFE4)"};
		table-layout: fixed;
		font-size: 1em;
		width: 100%;

		&[data-autosize='true'] {
			table-layout: auto;
		}

		& {
			* {
				box-sizing: border-box;
			}
			hr {
				box-sizing: content-box;
			}

			tbody {
				border-bottom: none;
			}
			th td {
				background-color: ${"var(--ds-background-neutral-subtle, #00000000)"};
			}

			${(0,s.fg)("platform_editor_renderer_table_header_styles")?"> tbody > tr > th, > tbody > tr > td":"th, td"} {
				min-width: ${g}px;
				font-weight: ${"var(--ds-font-weight-regular, 400)"};
				vertical-align: top;
				border: 1px solid ${"var(--ds-background-accent-gray-subtler, #DCDFE4)"};
				border-right-width: 0;
				border-bottom-width: 0;

				padding: ${"var(--ds-space-100, 8px)"};
				/* https://stackoverflow.com/questions/7517127/borders-not-shown-in-firefox-with-border-collapse-on-table-position-relative-o */
				${d.X.gecko||d.X.ie||d.X.mac&&d.X.chrome?"background-clip: padding-box;":""}

				${(0,l.U)("nested-dnd",!0)?o.iv`
				> :nth-child(1 of :not(style, .ProseMirror-gapcursor, .ProseMirror-widget, span)) {
					margin-top: 0;
				}
			`:o.iv`
				> :first-child:not(style),
				> style:first-child + * {
					margin-top: 0;
				}

				> .ProseMirror-gapcursor:first-child + *,
				> style:first-child + .ProseMirror-gapcursor + * {
					margin-top: 0;
				}

				> .ProseMirror-gapcursor:first-child + span + *,
				> style:first-child + .ProseMirror-gapcursor + span + * {
					margin-top: 0;
				}
			`}

				th p:not(:first-of-type),
				td p:not(:first-of-type) {
					margin-top: ${"var(--ds-space-150, 12px)"};
				}
			}

			// Ensures nested tables are compatible with parent table background color - uses specificity to ensure tables nested by extensions are not affected
			> tbody > tr > td {
				background-color: ${"var(--ds-surface, #FFFFFF)"};
			}

			th {
				background-color: ${"var(--ds-background-accent-gray-subtlest, #F1F2F4)"};
				text-align: left;

				/* only apply this styling to codeblocks in default background headercells */
				/* TODO this needs to be overhauled as it relies on unsafe selectors */
				&:not([style]):not(.danger) {
					.${c.zq.CODEBLOCK_CONTAINER}:not(.danger) {
						background-color: ${"var(--ds-surface-raised, #FFFFFF)"};

						:not(.${i.ur}) {
							box-shadow: 0px 0px 0px 1px ${"var(--ds-border, #091E4224)"};
						}

						.${c.zq.CODEBLOCK_CONTENT_WRAPPER} {
							background-image: ${(0,a.u)({leftCoverWidth:"var(--ds-space-300, 24px)"})};

							background-color: ${"var(--ds-background-neutral, #091E420F)"};
						}

						.${c.zq.CODEBLOCK_LINE_NUMBER_GUTTER} {
							background-color: ${"var(--ds-background-neutral, #091E420F)"};
						}

						/* this is only relevant to the element taken care of by renderer */
						> [data-ds--code--code-block] {
							background-image: ${(0,a.u)({leftCoverWidth:"var(--ds-space-300, 24px)"})}!important;

							background-color: ${"var(--ds-background-neutral, #091E420F)"}!important;

							// selector lives inside @atlaskit/code
							--ds--code--line-number-bg-color: ${"var(--ds-background-neutral, #091E420F)"};
						}
					}
				}
			}
		}
	}
`,C=(e,t,r=!0)=>{switch(e){case"full-width":return t?Math.min(t-(r?i._2:0),i.zJ):i.zJ;case"wide":return t?Math.min(t-(r?i._2:0),i.uz):i.uz;default:return"inherit"}}},935216:(e,t,r)=>{r.d(t,{L:()=>a,o:()=>i});var o=r(728165),n=r(700335);const i={DECISION_CONTAINER:"decisionItemView-content-wrap",TASK_CONTAINER:"taskItemView-content-wrap",TASK_ITEM:"task-item"},a=o.iv`
	.ProseMirror {
		.taskItemView-content-wrap,
		.${i.DECISION_CONTAINER} {
			position: relative;
			min-width: ${n.cw}px;
		}

		.${i.DECISION_CONTAINER} {
			margin-top: 0;
		}

		.${i.TASK_CONTAINER} {
			span[contenteditable='false'] {
				height: ${n.pt}em;
			}
		}

		.${i.TASK_ITEM} {
			line-height: ${n.pt};
		}
	}

	div[data-task-local-id] {
		span[contenteditable='false'] {
			height: ${n.pt}em;
		}
		span[contenteditable='false'] + div {
			line-height: ${n.pt}em;
		}
	}

	div[data-task-list-local-id] {
		margin: ${"var(--ds-space-150, 12px)"} 0 0 0;
	}

	div[data-task-list-local-id] {
		// If task item is not first in the list then set margin top to 4px.
		div + div {
			margin-top: ${"var(--ds-space-050, 4px)"};
		}
	}

	// If task list is not first in the document then set margin top to 4px.
	div[data-task-list-local-id] div[data-task-list-local-id] {
		margin-top: ${"var(--ds-space-050, 4px)"};
		margin-left: ${"var(--ds-space-300, 24px)"};
	}

	/* When action list is inside panel */
	.ak-editor-panel__content {
		> div[data-task-list-local-id]:first-child {
			margin: 0 0 0 0 !important;
		}
	}
`},713833:(e,t,r)=>{r.d(t,{E:()=>o});const o=(0,r(728165).iv)({".fabric-text-color-mark":{color:"var(--custom-palette-color, inherit)"},"a .fabric-text-color-mark":{color:"unset"}})},466851:(e,t,r)=>{r.d(t,{u:()=>o});const o=(0,r(728165).iv)({wordWrap:"break-word",whiteSpace:"pre-wrap"})},9219:(e,t,r)=>{r.d(t,{P:()=>o});const o="ak-renderer-tableHeader-sorting-icon"},490395:(e,t,r)=>{r.d(t,{Z:()=>s});var o=r(54217);const n={"editor.font.heading.h1":'normal 500 1.71429em/1.16667 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h2":'normal 500 1.42857em/1.2 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h3":'normal 600 1.14286em/1.25 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h4":'normal 600 1em/1.14286 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h5":'normal 600 0.857143em/1.33333 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h6":'normal 700 0.785714em/1.45455 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.body":'normal 400 1em/1.714 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.weight.heading.h1.bold":"700","editor.font.weight.heading.h2.bold":"700","editor.font.weight.heading.h3.bold":"700","editor.font.weight.heading.h4.bold":"700","editor.font.weight.heading.h5.bold":"700","editor.font.weight.heading.h6.bold":"700"},i={"editor.font.heading.h1":'normal 600 1.71429em/1.16667 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h2":'normal 600 1.42857em/1.2 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h3":'normal 600 1.14286em/1.25 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h4":'normal 600  1em/1.14286 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h5":'normal 600  0.857143em/1.33333 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h6":'normal 600 0.785714em/1.45455 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.body":'normal 400 1em/1.714 ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.weight.heading.h1.bold":"700","editor.font.weight.heading.h2.bold":"700","editor.font.weight.heading.h3.bold":"700","editor.font.weight.heading.h4.bold":"700","editor.font.weight.heading.h5.bold":"700","editor.font.weight.heading.h6.bold":"700"},a={"editor.font.heading.h1":'normal 600 1.71429em/1.16667 "Atlassian Sans", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h2":'normal 600 1.42857em/1.2 "Atlassian Sans", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h3":'normal 600 1.14286em/1.25 "Atlassian Sans", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h4":'normal 600 1em/1.14286 "Atlassian Sans", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h5":'normal 600 0.857143em/1.33333 "Atlassian Sans", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.heading.h6":'normal 600 0.785714em/1.45455 "Atlassian Sans", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.body":'normal 400 1em/1.714 "Atlassian Sans", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif',"editor.font.weight.heading.h1.bold":"700","editor.font.weight.heading.h2.bold":"700","editor.font.weight.heading.h3.bold":"700","editor.font.weight.heading.h4.bold":"700","editor.font.weight.heading.h5.bold":"700","editor.font.weight.heading.h6.bold":"700"};const s=function(e){let t;return t=(0,o.fg)("platform_editor_typography_ugc")?(0,o.fg)("platform-dst-jira-web-fonts")||(0,o.fg)("confluence_typography_refreshed")||(0,o.fg)("atlas_editor_typography_refreshed")?a:i:n,t[e]}},425823:(e,t,r)=>{r.d(t,{G:()=>a});var o=r(256666),n=r(202784),i=r(443434);class a extends n.Component{constructor(...e){super(...e),(0,o.Z)(this,"state",{missingIntlProviderInAncestry:!1})}componentDidCatch(e,t){if(r=e,!r?.toString()?.includes("<IntlProvider> needs to exist in the component ancestry"))throw e;var r;this.setState({missingIntlProviderInAncestry:!0})}render(){return this.state.missingIntlProviderInAncestry?n.createElement(i.Z,{locale:"en"},this.props.children):this.props.children}}},311849:(e,t,r)=>{r.d(t,{$:()=>a,Z:()=>s});var o=r(256666),n=r(202784),i=r(876454);const a={RIGHT_SHADOW:"right-shadow",LEFT_SHADOW:"left-shadow"};function s(e,t){return class extends n.Component{constructor(...e){super(...e),(0,o.Z)(this,"overflowContainer",void 0),(0,o.Z)(this,"container",void 0),(0,o.Z)(this,"shadowObserver",void 0),(0,o.Z)(this,"overflowContainerWidth",0),(0,o.Z)(this,"scrollable",void 0),(0,o.Z)(this,"diff",void 0),(0,o.Z)(this,"state",{showLeftShadow:!1,showRightShadow:!1}),(0,o.Z)(this,"handleScroll",(e=>{this.overflowContainer&&e.target===this.overflowContainer&&!t.useShadowObserver&&this.updateShadows()})),(0,o.Z)(this,"updateShadows",(()=>{t.useShadowObserver||this.setState((e=>{if(!this.overflowContainer)return;const t=this.calcOverflowDiff(),r=t>0&&t>this.overflowContainer.scrollLeft,o=this.showLeftShadow(this.overflowContainer);return o!==e.showLeftShadow||r!==this.state.showRightShadow?{showLeftShadow:o,showRightShadow:r}:null}))})),(0,o.Z)(this,"showLeftShadow",(e=>!!e&&e.scrollLeft>0)),(0,o.Z)(this,"calcOverflowDiff",(()=>this.overflowContainer?(this.diff=this.calcScrollableWidth(),this.diff-this.overflowContainer.offsetWidth):0)),(0,o.Z)(this,"calcScrollableWidth",(()=>{if(!this.scrollable&&this.overflowContainer)return this.overflowContainer.scrollWidth;if(!this.scrollable)return 0;let e=0;for(let t=0;t<this.scrollable.length;t++){e+=this.scrollable[t].scrollWidth}return e})),(0,o.Z)(this,"handleContainer",(e=>{e&&!this.container&&(this.container=e,this.overflowContainer=e.querySelector(t.overflowSelector),this.overflowContainer||(this.overflowContainer=e),t.useShadowObserver?this.initShadowObserver():(this.updateShadows(),this.overflowContainer.addEventListener("scroll",this.handleScroll)))}))}componentWillUnmount(){if(t.useShadowObserver)return this.shadowObserver&&this.shadowObserver.dispose();this.overflowContainer&&this.overflowContainer.removeEventListener("scroll",this.handleScroll),this.updateShadows()}componentDidUpdate(){t.useShadowObserver||this.updateShadows()}initShadowObserver(){!this.shadowObserver&&this.overflowContainer&&(this.shadowObserver=new i.Xx({scrollContainer:this.overflowContainer,onUpdateShadows:e=>{this.setState((t=>{const{showLeftShadow:r,showRightShadow:o}=e;return r!==t.showLeftShadow||o!==t.showRightShadow?{showLeftShadow:r,showRightShadow:o}:null}))}}))}render(){const{showLeftShadow:r,showRightShadow:o}=this.state,s=[o&&a.RIGHT_SHADOW,r&&a.LEFT_SHADOW,t.useShadowObserver&&i.S4.SHADOW_CONTAINER].filter(Boolean).join(" ");return n.createElement(e,{handleRef:this.handleContainer,shadowClassNames:s,...this.props})}}}},876454:(e,t,r)=>{r.d(t,{S4:()=>i,Xx:()=>a});var o=r(256666);let n=function(e){return e.SHOW_LEFT_SHADOW="showLeftShadow",e.SHOW_RIGHT_SHADOW="showRightShadow",e}({});const i={SENTINEL_LEFT:"sentinel-left",SENTINEL_RIGHT:"sentinel-right",SHADOW_CONTAINER:"with-shadow-observer"};class a{constructor({scrollContainer:e,onUpdateShadows:t}){(0,o.Z)(this,"intersectionObserver",void 0),(0,o.Z)(this,"scrollContainer",void 0),(0,o.Z)(this,"onUpdateShadows",void 0),(0,o.Z)(this,"sentinels",{}),(0,o.Z)(this,"requestCallbackId",void 0),(0,o.Z)(this,"shadowStates",{[n.SHOW_LEFT_SHADOW]:!1,[n.SHOW_RIGHT_SHADOW]:!1}),(0,o.Z)(this,"init",(()=>{this.scrollContainer&&!this.intersectionObserver&&(this.sentinels.right=document.createElement("div"),this.sentinels.right.classList.add(i.SENTINEL_RIGHT),this.scrollContainer.appendChild(this.sentinels.right),this.sentinels.left=document.createElement("div"),this.sentinels.left.classList.add(i.SENTINEL_LEFT),this.scrollContainer.prepend(this.sentinels.left),this.intersectionObserver=new IntersectionObserver(((e,t)=>{e.forEach(this.onIntersect)}),{root:this.scrollContainer,rootMargin:"1px"}),this.intersectionObserver.observe(this.sentinels.left),this.intersectionObserver.observe(this.sentinels.right))})),(0,o.Z)(this,"onIntersect",(e=>{var t;this.requestCallbackId=(t=()=>{e.target.classList.contains(i.SENTINEL_LEFT)&&(this.shadowStates[n.SHOW_LEFT_SHADOW]=!e.isIntersecting),e.target.classList.contains(i.SENTINEL_RIGHT)&&(this.shadowStates[n.SHOW_RIGHT_SHADOW]=!e.isIntersecting),this.onUpdateShadows(this.shadowStates)},window.requestIdleCallback?window.requestIdleCallback(t):window.requestAnimationFrame(t))})),this.scrollContainer=e,this.onUpdateShadows=t,this.init()}dispose(){var e;this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=void 0,this.requestCallbackId&&(e=this.requestCallbackId,window.cancelIdleCallback?window.cancelIdleCallback(e):window.cancelAnimationFrame(e)))}}},224626:(e,t,r)=>{r.d(t,{Z:()=>f});var o=r(202784),n=r(728165),i=r(46320),a=r(700335),s=r(479111),l=r(753428),d=r(336003),c=r(991071),p=r(108001),u=r(806358);const h=(0,n.iv)({background:"var(--ds-background-disabled, #091E4208)",border:"1px dashed var(--ds-border-disabled, #091E420F)",borderRadius:"var(--ds-border-radius, 3px)",boxSizing:"border-box",cursor:"default",display:"flex",fontSize:(0,a.Gh)(14),margin:"var(--ds-space-100, 8px) 0",minHeight:"24px",padding:"var(--ds-space-150, 12px)",textAlign:"center",verticalAlign:"text-bottom",minWidth:"120px",alignItems:"center",justifyContent:"center"}),f=(0,i.ZP)((({node:e,intl:t,dispatchAnalyticsEvent:r})=>{const i=(0,u.B)(c.x.unsupportedBlockContent,c.x.unsupportedBlockContent.defaultMessage+":",e,t),a=t.formatMessage(c.x.unsupportedContentTooltip),{current:f}=(0,o.useRef)({padding:"4px"}),m=e?.attrs.originalValue.type,g=(0,o.useCallback)((()=>r&&(0,p.u9)(r,d.VJ.ON_UNSUPPORTED_BLOCK,m)),[r,m]);return(0,n.tZ)("div",{css:h,className:"unsupported"},i,(0,n.tZ)(l.Z,{content:a,hideTooltipOnClick:!1,position:"bottom",onShow:g,strategy:"absolute"},(0,n.tZ)("span",{style:f},(0,n.tZ)(s.Z,{label:"?",LEGACY_size:"small"}))))}))},714559:(e,t,r)=>{r.d(t,{Z:()=>f});var o=r(202784),n=r(728165),i=r(46320),a=r(700335),s=r(479111),l=r(753428),d=r(336003),c=r(991071),p=r(108001),u=r(806358);const h=(0,n.iv)({alignItems:"center",background:"var(--ds-background-disabled, #091E4208)",border:"1px dashed var(--ds-border-disabled, #091E420F)",borderRadius:"var(--ds-border-radius, 3px)",boxSizing:"border-box",cursor:"default",display:"inline-flex",fontSize:(0,a.Gh)(14),margin:"0 var(--ds-space-025, 2px)",minHeight:"24px",padding:"0 var(--ds-space-100, 8px)",verticalAlign:"middle",whiteSpace:"nowrap"}),f=(0,i.ZP)((({node:e,intl:t,dispatchAnalyticsEvent:r})=>{const i=(0,u.B)(c.x.unsupportedInlineContent,"Unsupported",e,t),a=t.formatMessage(c.x.unsupportedContentTooltip),{current:f}=(0,o.useRef)({padding:"4px"}),m=e?.attrs.originalValue.type,g=(0,o.useCallback)((()=>r&&(0,p.u9)(r,d.VJ.ON_UNSUPPORTED_INLINE,m)),[r,m]);return(0,n.tZ)("span",{css:h},i,(0,n.tZ)(l.Z,{content:a,hideTooltipOnClick:!1,position:"bottom",onShow:g,strategy:"absolute"},(0,n.tZ)("span",{style:f},(0,n.tZ)(s.Z,{label:"?",LEGACY_size:"small"}))))}))},661857:(e,t,r)=>{r.d(t,{DF:()=>p,E3:()=>u,iF:()=>g,iu:()=>c,mP:()=>f});var o=r(202784),n=r(728165),i=r(508429),a=r(926947),s=r(880342),l=r(485097);const d=(0,n.iv)({position:"relative",width:"100%"});function c(e=0){return e>=1266&&e<2146?"M":e>=2146?"L":"S"}function p(e=0){return{width:e,breakpoint:c(e)}}const u=o.createContext(p()),{Provider:h,Consumer:f}=u,m=(0,i.Z)((()=>(0,l.y)()?0:document.body?.offsetWidth??0)),g=({className:e,shouldCheckExistingValue:t,children:r})=>{const i=(0,o.useContext)(u),[l,c]=(0,o.useState)(m),f=(0,o.useRef)(l),g=(0,o.useRef)(!0),b=(0,o.useMemo)((()=>p(l)),[l]),v=(0,o.useMemo)((()=>(0,a.Z)((e=>{const t=f.current||0;Math.abs(t-e)<30||g.current&&c(e)}))),[]),w=t&&i.width>0;return o.useLayoutEffect((()=>(g.current=!0,()=>{g.current=!1})),[]),(0,n.tZ)("div",{css:d,className:e},!w&&(0,n.tZ)(o.Fragment,null,(0,n.tZ)(s.K,{setWidth:v,offscreen:!0}),(0,n.tZ)(h,{value:b},r)),w&&r)}},806358:(e,t,r)=>{function o(e,t,r,o){let n=!0;const i=o?o.locale:"en";let a=e.defaultMessage;if(r&&i.startsWith("en")){const{originalValue:e}=r.attrs;e.text||e.attrs&&e.attrs.text?(a=e.text?e.text:e.attrs.text,n=!1):e.type&&(a=`${t} ${e.type}`,n=!1)}return o&&n?o.formatMessage(e):a}r.d(t,{B:()=>o})},705576:(e,t,r)=>{r.d(t,{$L:()=>s,DQ:()=>u,a$:()=>d,a9:()=>l,gq:()=>c});var o=r(279249),n=r(627191),i=r(511275),a=r(37108);const s=e=>{switch(e){case"full-page":return o.Dj.FIXED_WIDTH;case"full-width":return o.Dj.FULL_WIDTH;case"comment":return o.Dj.COMMENT;case"chromeless":return o.Dj.CHROMELESS;case"mobile":return o.Dj.MOBILE}},l=e=>e?`editor_${s(e)}`:"_unknown",d=(e,t,r)=>e>t&&e<=r?p.DEGRADED:e>r?p.BLOCKING:p.NORMAL;function c(e){const{schema:t,name:r}=e.$from.doc.type;if(e instanceof n.qv)return e.node.type.name;if(e instanceof a.X)return t.nodes.table.name;const o=(0,i.Kk)((e=>e.type!==t.nodes.paragraph))(e);return o?o.node.type.name:r}let p=function(e){return e.NORMAL="normal",e.DEGRADED="degraded",e.BLOCKING="blocking",e}({});const u="EDITOR_ANALYTICS_EVENT"},616468:(e,t,r)=>{r.d(t,{SF:()=>s,TX:()=>d,_u:()=>a,hO:()=>i,i7:()=>c,mC:()=>p,nX:()=>u,vI:()=>l});var o=r(129873),n=r(54217);const i=(e,t,r)=>{const{from:o,to:i}=e;if(isNaN(o+i)||i-o<=0||i<0||o<0)return!1;let a=!1;return t.nodesBetween(e.from,e.to,((e,t,o)=>{if(r.nodes.hardBreak===e.type)return!1;if((0,n.fg)("editor_inline_comments_on_inline_nodes")){const t=["emoji","status","date","mention","inlineCard"].includes(e.type.name);if(e.isInline&&!e.isText&&!t||e.isLeaf&&!e.isText&&!t||e.isText&&!o?.type.allowsMarkType(r.marks.annotation))return a=!0,!1}else if(e.isInline&&!e.isText||e.isLeaf&&!e.isText||e.isText&&!o?.type.allowsMarkType(r.marks.annotation))return a=!0,!1;return!0})),!a},a=(e,t,r)=>{const{from:o,to:n}=e,i=new Set;return t.nodesBetween(o,n,(e=>!e.marks||(e.marks.forEach((e=>{e.type===r.marks.annotation&&e.attrs&&i.add(e.attrs.id)})),!0))),Array.from(i)};function s(e,t){const{schema:{marks:{annotation:r}}}=t;return!!(r&&e&&e.marks.length&&r.isInSet(e.marks))}function l(e,t){if(!e.content.size)return!1;let r=!1;return e.content.forEach((e=>{if(r=r||s(e,t),r)return!0;e.descendants((e=>!s(e,t)||(r=!0,!1)))})),r}function d({doc:e,pos:t}){if(!(0,n.fg)("editor_inline_comments_on_inline_nodes"))return;const r=new Set;try{e.nodesBetween(t.from,t.to,(e=>{e.isInline&&r.add(e.type.name)}));return[...r].sort()}catch{return}}function c(e,t){if(!(0,n.fg)("editor_inline_comments_on_inline_nodes"))return;const r=e.schema.marks.annotation.create({id:t,annotationType:o.j9.INLINE_COMMENT}),i=new Set;return e.doc.descendants(((e,t)=>(r.isInSet(e.marks)&&i.add(e.type.name),!0))),[...i].sort()}function p(e){if(!(0,n.fg)("editor_inline_comments_paste_insert_nodes"))return;return e.marks().filter((t=>t.type===e.doc.type.schema.marks.annotation))}function u(e,t){const{text:r,paragraph:o}=t.nodes;let n=!1;return e.content().content.descendants((e=>!(e.type===o&&!e.content.size)&&(e.type===r&&e.textContent||(n=!0),!n))),!n}},622779:(e,t,r)=>{r.d(t,{X:()=>o});const o={mac:!1,windows:!1,ie:!1,ie_version:0,gecko:!1,gecko_version:0,chrome:!1,chrome_version:0,android:!1,ios:!1,webkit:!1,safari:!1,safari_version:0,supportsIntersectionObserver:!1,supportsResizeObserver:!1};if("undefined"!=typeof navigator){const e=/(?:Edge|Edg)\/(\d+)/.exec(navigator.userAgent),t=/MSIE \d/.test(navigator.userAgent),r=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);o.mac=/Mac/.test(navigator.platform),o.windows="Windows"===navigator.userAgentData?.platform||/Windows|Win\d+/i.test(navigator.userAgent);const n=o.ie=!!(t||r||e);o.ie_version=t?document.documentMode||6:r?+r[1]:e?+e[1]:null,o.gecko=!n&&/gecko\/\d/i.test(navigator.userAgent),o.gecko_version=parseInt((navigator.userAgent.match(/Firefox\/(\d+)/)||[])[1],10),o.chrome=!n&&/Chrome\//.test(navigator.userAgent),o.chrome_version=parseInt((navigator.userAgent.match(/Chrome\/(\d+)/)||[])[1],10),o.android=/Android \d/.test(navigator.userAgent),o.ios=!n&&/AppleWebKit/.test(navigator.userAgent)&&/Mobile\/\w+/.test(navigator.userAgent),o.webkit=!n&&!!document.documentElement&&"WebkitAppearance"in document.documentElement.style,o.safari=Boolean(navigator.vendor&&navigator.vendor.indexOf("Apple")>-1&&navigator.userAgent&&-1===navigator.userAgent.indexOf("CriOS")&&-1===navigator.userAgent.indexOf("FxiOS")),o.safari_version=parseInt((navigator.userAgent.match(/Version\/([0-9\._]+).*Safari/)||[])[1],10),o.supportsIntersectionObserver="undefined"!=typeof window&&"IntersectionObserver"in window&&"IntersectionObserverEntry"in window&&"intersectionRatio"in window.IntersectionObserverEntry.prototype,o.supportsResizeObserver="undefined"!=typeof window&&"ResizeObserver"in window&&"ResizeObserverEntry"in window}},134399:(e,t,r)=>{let o;function n(){return void 0===o&&(o="undefined"!=typeof window&&"performance"in window&&["measure","clearMeasures","clearMarks","getEntriesByName","getEntriesByType","now"].every((e=>!!performance[e]))),o}function i(){return!("undefined"==typeof window||!("PerformanceObserver"in window))}r.d(t,{D4:()=>n,bh:()=>i})},820598:(e,t,r)=>{r.d(t,{W:()=>n,a:()=>i});var o=r(134399);const n=()=>{if("undefined"==typeof document)return{distortedDuration:!1,cleanup(){}};let e="visible"!==document.visibilityState;function t(){"visible"!==document.visibilityState&&(e=!0)}return document.addEventListener("visibilitychange",t),{distortedDuration:e,cleanup(){document.removeEventListener("visibilitychange",t)}}};function i(e,t){if(!(0,o.D4)())return;const r=`[START]: ${e}`,i=`[END]: ${e}`,a=performance.now();performance.mark(r);const s=n();requestAnimationFrame((()=>{requestAnimationFrame((()=>{performance.mark(i),s.cleanup();const o=performance.now()-a;try{performance.measure(e,r,i);const n=performance.getEntriesByName(e).pop();t(n?{duration:n.duration,startTime:n.startTime,distortedDuration:s.distortedDuration}:{duration:o,startTime:a,distortedDuration:s.distortedDuration})}catch(n){t({duration:o,startTime:a,distortedDuration:s.distortedDuration})}performance.clearMeasures(e),performance.clearMarks(r),performance.clearMarks(i)}))}))}},892337:(e,t,r)=>{r.d(t,{i:()=>n});var o=r(134399);function n(){if(!(0,o.D4)())return;const e=performance.getEntriesByType("navigation")[0];return e?e.responseEnd:void 0}},17070:(e,t,r)=>{r.d(t,{Ak:()=>a,To:()=>l,Ym:()=>n,gf:()=>i,oc:()=>s});var o=r(54217);function n(e){let t=[];return e.forEach((e=>{const r=[];e.forEach((e=>{const{colspan:t,colwidth:o}=e.attrs;Array.isArray(o)?r.push(...o):void 0!==t&&t>1?r.push(...Array(t).fill(0)):r.push(0)})),r.length>t.length&&(t=r)})),t}function i(e){if((0,o.fg)("platform_editor_table_row_span_fix")){const t=e.firstChild,r=[];return t&&t.forEach((e=>{const{colspan:t,colwidth:o}=e.attrs;Array.isArray(o)?r.push(...o):t>1?r.push(...Array(t).fill(0)):r.push(0)})),r}let t=[];const r=e.firstChild;return r&&r.forEach((e=>{const r=e.attrs.colwidth||[0];r&&(t=[...t,...r])})),t}function a(e){let t=!1;return e.descendants((e=>{if("tableRow"===e.type.name)return!0;const{colspan:r,rowspan:o}=e.attrs;return(r>1||o>1)&&(t=!0),!1})),t}function s(e){const t=[];return e.forEach((e=>{if("tableRow"===e.type.name){const r=[];e.forEach((e=>r.push(e))),t.push(r)}})),t}function l(e,t,r){if(!t.nodes.tableRow)return!1;const o=e.doc;let n=e;const i="before"===r?"nodeBefore":"nodeAfter";for(;n.depth>0;){const e=n[i]?.type;if(e===t.nodes.tableRow)return!0;n=o.resolve(n[r]())}return!1}},108001:(e,t,r)=>{r.d(t,{cn:()=>a,p$:()=>s,u9:()=>l});var o=r(336003);const n=["align","annotationType","extensionKey","extensionType","layout","type","localId","mode","language","timestamp","state","originalWidth","originalHeight","height","width","shortName","level","userType","order","panelType","color","style","isNumberColumnEnabled","colspan","rowspan","colwidth","background"];const i=(e={})=>{const t=Object.assign({},e);return Object.keys(e).filter((e=>!n.includes(e))).forEach((e=>{null!==t[e]?t[e]="":t[e]="null"})),t},a=(e,t,r,n="")=>{const{type:i,marks:l}=e,{unsupportedMark:d,unsupportedNodeAttribute:c}=t.marks,{unsupportedInline:p,unsupportedBlock:u}=t.nodes,h=n.split(" ").pop()||"";if(l.length&&l.forEach((e=>{if(e.type===d){const{originalValue:t}=e.attrs||{},{type:i}=t||{},a={type:i||"",ancestry:n,parentType:h,marks:[],attrs:t.attrs||{}};s(r,o.VJ.UNSUPPORTED_MARK,a)}else if(e.type===c){const{unsupported:t}=e.attrs||{},a={type:i.name||"",ancestry:n,parentType:h,marks:[],attrs:t||{}};s(r,o.VJ.UNSUPPORTED_NODE_ATTRIBUTE,a)}})),i===p||i===u){const{originalValue:t}=e.attrs||{},{marks:a}=t||[],{attrs:l}=t||{},{type:d}=t||{},c={type:d||"",ancestry:n,parentType:h,marks:a||[],attrs:l||{}},u=i===p?o.VJ.UNSUPPORTED_INLINE:o.VJ.UNSUPPORTED_BLOCK;s(r,u,c)}else e.content.forEach((o=>a(o,t,r,function(e,t){const{name:r}=e.type;return t?`${t} ${r}`:r}(e,n))))},s=(e,t,r,n)=>{const a=i(r.attrs),s=((e=[])=>{const t=[];return e.forEach((e=>{if(e.attrs){const r=i(e.attrs);t.push({...e,attrs:r})}else t.push({...e})})),t})(r.marks),l={type:r.type,ancestry:r.ancestry,parentType:r.parentType,attrs:a,marks:s};e({action:o.om.UNSUPPORTED_CONTENT_ENCOUNTERED,actionSubject:o.Wt.DOCUMENT,actionSubjectId:t,attributes:{unsupportedNode:l,...!!n&&{errorCode:n}},eventType:o.Ze.TRACK})},l=(e,t,r)=>{((e,t,r,n)=>{t({action:e,actionSubjectId:r,actionSubject:o.Wt.TOOLTIP,eventType:o.Ze.UI,attributes:{unsupportedNodeType:n}})})(o.om.UNSUPPORTED_TOOLTIP_VIEWED,e,t,r)}},273836:(e,t,r)=>{r.d(t,{gh:()=>c});var o=r(572759),n=r(336003),i=r(108001);const a="unsupportedNodeAttribute",s=(e,t,r)=>(o,n,i)=>l(o,n,i,e,t,r),l=(e,t,r,o,n,i)=>{if(e&&e.type===a)return e;if(r.isMark)return p(t.meta,"mark");if(r.isNodeAttribute){const r=e&&e.type?e.type:void 0;return{type:a,attrs:{type:{nodeType:r},unsupported:t.meta}}}if(!(e&&o.indexOf(e.type)>-1)){if("MISSING_PROPERTIES"===t.code&&"paragraph"===e.type)return{type:"paragraph",content:[]};if("INVALID_CONTENT_LENGTH"===t.code){if(t.meta&&r.allowUnsupportedBlock&&e.content)return function(e,t,r,o,n){const i=e.meta;"maximum"===i.type&&(t.content=t.content.filter((e=>!!e)).map(((e,t)=>t>=i.requiredLength&&"unsupportedBlock"!==e.type?p(e):r(e,s(o,r,n)).entity)));if("minimum"===i.type){if(0===t.content.length)return p(t);t.content=t.content.filter((e=>!!e)).map((e=>"unsupportedBlock"!==e.type?p(e):e))}return t}(t,e,n,o,i);i&&d(i,t,e)}return r.allowUnsupportedBlock?p(e):r.allowUnsupportedInline?p(e,"inline"):(i&&d(i,t,e),e)}};function d(e,t,r){e&&(0,i.p$)(e,n.VJ.UNSUPPORTED_ERROR,{type:r.type||"",ancestry:r.ancestorHierarchy||"",parentType:r.parentType||"",marks:r.marks||[],attrs:r.attrs||{}},t.code)}const c=(e,t,r)=>{const n=Object.keys(e.nodes),i=Object.keys(e.marks),a=(0,o.s)(n,i,{allowPrivateAttributes:!0}),l={type:"doc",content:[]},{entity:d=l}=a(t,s(i,a,r));return d};function p(e,t="block"){let r;switch(t){case"inline":r="unsupportedInline";break;case"mark":r="unsupportedMark";break;default:r="unsupportedBlock"}return{type:r,attrs:{originalValue:e}}}},751744:(e,t,r)=>{r.d(t,{ES:()=>n,N1:()=>i});var o=r(219695);function n(e){const t=a[e.toUpperCase()];return t?t.token:void 0}function i(e){const t=a[e.toUpperCase()];return t?t.getValue(e):void 0}const a={"#DEEBFF":{getValue:e=>(0,o.Z)("color.background.accent.blue.subtlest",e),token:"var(--ds-background-accent-blue-subtlest, #E9F2FF)"},"#B3D4FF":{getValue:e=>(0,o.Z)("color.background.accent.blue.subtler",e),token:"var(--ds-background-accent-blue-subtler, #CCE0FF)"},"#4C9AFF":{getValue:e=>(0,o.Z)("color.background.accent.blue.subtle",e),token:"var(--ds-background-accent-blue-subtle, #579DFF)"},"#E6FCFF":{getValue:e=>(0,o.Z)("color.background.accent.teal.subtlest",e),token:"var(--ds-background-accent-teal-subtlest, #E7F9FF)"},"#B3F5FF":{getValue:e=>(0,o.Z)("color.background.accent.teal.subtler",e),token:"var(--ds-background-accent-teal-subtler, #C6EDFB)"},"#79E2F2":{getValue:e=>(0,o.Z)("color.background.accent.teal.subtle",e),token:"var(--ds-background-accent-teal-subtle, #6CC3E0)"},"#E3FCEF":{getValue:e=>(0,o.Z)("color.background.accent.green.subtlest",e),token:"var(--ds-background-accent-green-subtlest, #DCFFF1)"},"#ABF5D1":{getValue:e=>(0,o.Z)("color.background.accent.green.subtler",e),token:"var(--ds-background-accent-green-subtler, #BAF3DB)"},"#57D9A3":{getValue:e=>(0,o.Z)("color.background.accent.green.subtle",e),token:"var(--ds-background-accent-green-subtle, #4BCE97)"},"#FFFAE6":{getValue:e=>(0,o.Z)("color.background.accent.yellow.subtlest",e),token:"var(--ds-background-accent-yellow-subtlest, #FFF7D6)"},"#FFF0B3":{getValue:e=>(0,o.Z)("color.background.accent.yellow.subtler",e),token:"var(--ds-background-accent-yellow-subtler, #F8E6A0)"},"#FFC400":{getValue:e=>(0,o.Z)("color.background.accent.orange.subtle",e),token:"var(--ds-background-accent-orange-subtle, #FEA362)"},"#FFEBE6":{getValue:e=>(0,o.Z)("color.background.accent.red.subtlest",e),token:"var(--ds-background-accent-red-subtlest, #FFECEB)"},"#FFBDAD":{getValue:e=>(0,o.Z)("color.background.accent.red.subtler",e),token:"var(--ds-background-accent-red-subtler, #FFD5D2)"},"#FF8F73":{getValue:e=>(0,o.Z)("color.background.accent.red.subtle",e),token:"var(--ds-background-accent-red-subtle, #F87168)"},"#EAE6FF":{getValue:e=>(0,o.Z)("color.background.accent.purple.subtlest",e),token:"var(--ds-background-accent-purple-subtlest, #F3F0FF)"},"#C0B6F2":{getValue:e=>(0,o.Z)("color.background.accent.purple.subtler",e),token:"var(--ds-background-accent-purple-subtler, #DFD8FD)"},"#998DD9":{getValue:e=>(0,o.Z)("color.background.accent.purple.subtle",e),token:"var(--ds-background-accent-purple-subtle, #9F8FEF)"},"#FFFFFF":{getValue:e=>(0,o.Z)("elevation.surface",e),token:"var(--ds-surface, #FFFFFF)"},"#F4F5F7":{getValue:e=>(0,o.Z)("color.background.accent.gray.subtlest",e),token:"var(--ds-background-accent-gray-subtlest, #F1F2F4)"},"#B3BAC5":{getValue:e=>(0,o.Z)("color.background.accent.gray.subtle",e),token:"var(--ds-background-accent-gray-subtle, #8590A2)"}}},197571:(e,t,r)=>{r.d(t,{u:()=>n});var o=r(728165);const n=({leftCoverWidth:e,rightCoverWidth:t})=>{const r="var(--ds-space-100, 8px)",n=e||r,i=t||r;return o.iv`
/* shadow cover left */
  linear-gradient(
    to right,
    ${"var(--ds-background-neutral, #091E420F)"} ${n},
    transparent ${n}
  ),
/* shadow cover background left */
  linear-gradient(
    to right,
    ${"var(--ds-surface-raised, #FFFFFF)"} ${n},
    transparent ${n}
  ),
/* shadow cover right */
  linear-gradient(
    to left,
    ${"var(--ds-background-neutral, #091E420F)"} ${i},
    transparent ${i}
  ),
/* shadow cover background right */
  linear-gradient(
    to left,
    ${"var(--ds-surface-raised, #FFFFFF)"} ${i},
    transparent ${i}
  ),
/* overflow shadow right spread */
  linear-gradient(
    to left,
    ${"var(--ds-shadow-overflow-spread, #091e4229)"} 0,
    ${"var(--ds-UNSAFE-transparent, transparent)"}  ${r}
  ),
  /* overflow shadow right perimeter */
  linear-gradient(
    to left,
    ${"var(--ds-shadow-overflow-perimeter, #091e421f)"} 0,
    ${"var(--ds-UNSAFE-transparent, transparent)"}  ${r}
  ),
  /* overflow shadow left spread */
  linear-gradient(
    to right,
    ${"var(--ds-shadow-overflow-spread, #091e4229)"} 0,
    ${"var(--ds-UNSAFE-transparent, transparent)"}  ${r}
  ),
  /* overflow shadow left perimeter */
  linear-gradient(
    to right,
    ${"var(--ds-shadow-overflow-perimeter, #091e421f)"} 0,
    ${"var(--ds-UNSAFE-transparent, transparent)"}  ${r}
  )
`}},37108:(e,t,r)=>{r.d(t,{X:()=>p});var o=r(256666),n=r(452665),i=r(627191),a=r(615013);class s{constructor(e,t){this.anchor=e,this.head=t}map(e){return new s(e.map(this.anchor),e.map(this.head))}resolve(e){const t=e.resolve(this.anchor),r=e.resolve(this.head);if("row"===t.parent.type.spec.tableRole&&"row"===r.parent.type.spec.tableRole&&t.index()<t.parent.childCount&&r.index()<r.parent.childCount&&(0,a.y)(t,r)){const o={type:"cell",anchor:t.pos,head:r.pos};return i.Y1.fromJSON(e,o)}return i.Y1.near(r,1)}}var l=r(877575),d=r(340239),c=r(1149);class p extends i.Y1{constructor(e,t=e){const r=function(e,t){const r=e.node(-1),o=l.rU.get(r),n=e.start(-1),a=o.rectBetween(e.pos-n,t.pos-n),s=e.node(0),d=o.cellsInRect(a).filter((e=>e!==t.pos-n));return d.unshift(t.pos-n),d.map((e=>{const t=r.nodeAt(e);if(null===t)throw new Error(`No cell at position ${e}`);const o=e+n+1;return new i.xm(s.resolve(o),s.resolve(o+t.content.size))}))}(e,t);super(r[0].$from,r[0].$to,r),(0,o.Z)(this,"$anchorCell",void 0),(0,o.Z)(this,"$headCell",void 0),(0,o.Z)(this,"visible",void 0),this.$anchorCell=e,this.$headCell=t,this.visible=!1}map(e,t){const r=e.resolve(t.map(this.$anchorCell.pos)),o=e.resolve(t.map(this.$headCell.pos));if((0,d.Fn)(r)&&(0,d.Fn)(o)&&(0,a.y)(r,o)){const e=this.$anchorCell.node(-1)!==r.node(-1);return e&&this.isRowSelection()?p.rowSelection(r,o):e&&this.isColSelection()?p.colSelection(r,o):new p(r,o)}return i.Bs.between(r,o)}content(){const e=this.$anchorCell.node(-1),t=l.rU.get(e),r=this.$anchorCell.start(-1),o=t.rectBetween(this.$anchorCell.pos-r,this.$headCell.pos-r),i={},a=[];for(let l=o.top;l<o.bottom;l++){const r=[];for(let n=l*t.width+o.left,a=o.left;a<o.right;a++,n++){const a=t.map[n];if(!i[a]){i[a]=!0;const n=t.findCell(a);let s=e.nodeAt(a);if(null==s)throw new Error(`No cell at position ${a}`);const l=o.left-n.left,d=n.right-o.right;if(l>0||d>0){let{attrs:e}=s;if(!e)throw new Error(`No cell at position ${a}`);l>0&&(e=(0,c.H6)(e,0,l)),d>0&&(e=(0,c.H6)(e,e.colspan-d,d)),s=n.left<o.left?s.type.createAndFill(e):s.type.create(e,s.content)}if(null==s)throw new Error("No cell at position after create/createAndFill");if(n.top<o.top||n.bottom>o.bottom){const e={...s.attrs,rowspan:Math.min(n.bottom,o.bottom)-Math.max(n.top,o.top)};s=n.top<o.top?s.type.createAndFill(e):s.type.create(e,s.content)}if(null==s)throw new Error("No cell at position before rowContent.push");r.push(s)}}a.push(e.child(l).copy(n.HY.from(r)))}const s=this.isColSelection()&&this.isRowSelection()?e:a;return new n.p2(n.HY.from(s),1,1)}replace(e,t=n.p2.empty){const r=e.steps.length,{ranges:o}=this;for(let i=0;i<o.length;i++){const{$from:a,$to:s}=o[i],l=e.mapping.slice(r);e.replace(l.map(a.pos),l.map(s.pos),i?n.p2.empty:t)}const a=i.Y1.findFrom(e.doc.resolve(e.mapping.slice(r).map(this.to)),-1);a&&e.setSelection(a)}replaceWith(e,t){this.replace(e,new n.p2(n.HY.from(t),0,0))}forEachCell(e){const t=this.$anchorCell.node(-1),r=l.rU.get(t),o=this.$anchorCell.start(-1),n=r.cellsInRect(r.rectBetween(this.$anchorCell.pos-o,this.$headCell.pos-o));for(let i=0;i<n.length;i++){const r=t.nodeAt(n[i]);if(null==r)throw new Error(`undefined cell at pos ${n[i]}`);e(r,o+n[i])}}isColSelection(){if(!this.$anchorCell||!this.$headCell)throw new Error("invalid $anchorCell or $headCell");const e=this.$anchorCell.index(-1),t=this.$headCell.index(-1);if(Math.min(e,t)>0)return!1;const r=e+this.$anchorCell.nodeAfter.attrs.rowspan,o=t+this.$headCell.nodeAfter.attrs.rowspan;return Math.max(r,o)===this.$headCell.node(-1).childCount}static colSelection(e,t=e){let r=e,o=t;const n=l.rU.get(r.node(-1)),i=r.start(-1),a=n.findCell(r.pos-i),s=n.findCell(o.pos-i),d=r.node(0);return a.top<=s.top?(a.top>0&&(r=d.resolve(i+n.map[a.left])),s.bottom<n.height&&(o=d.resolve(i+n.map[n.width*(n.height-1)+s.right-1]))):(s.top>0&&(o=d.resolve(i+n.map[s.left])),a.bottom<n.height&&(r=d.resolve(i+n.map[n.width*(n.height-1)+a.right-1]))),new p(r,o)}isRowSelection(){if(!this.$anchorCell||!this.$headCell)return!1;const e=this.$anchorCell.start(-1),t=l.rU.get(this.$anchorCell.node(-1)),r=t.rowCount(this.$anchorCell.pos-e)===t.rowCount(this.$headCell.pos-e),o=t.getMaxColInRow(this.$anchorCell);if(r&&this.ranges.length<=t.width&&!t.isPosMerged(this.$anchorCell.pos-e)&&!t.isPosMerged(this.$headCell.pos-e))return this.ranges.length===o;const n=t.colCount(this.$anchorCell.pos-e),i=t.colCount(this.$headCell.pos-e);if(Math.min(n,i)>0)return!1;const a=n+this.$anchorCell.nodeAfter.attrs.colspan,s=i+this.$headCell.nodeAfter.attrs.colspan;return Math.max(a,s)===t.width}eq(e){return e instanceof p&&e.$anchorCell.pos===this.$anchorCell.pos&&e.$headCell.pos===this.$headCell.pos}static rowSelection(e,t=e){let r=e,o=t;const n=l.rU.get(r.node(-1)),i=r.start(-1),a=n.findCell(r.pos-i),s=n.findCell(o.pos-i),d=r.node(0);return a.left<=s.left?(a.left>0&&(r=d.resolve(i+n.map[a.top*n.width])),s.right<n.width&&(o=d.resolve(i+n.map[n.width*(s.top+1)-1]))):(s.left>0&&(o=d.resolve(i+n.map[s.top*n.width])),a.right<n.width&&(r=d.resolve(i+n.map[n.width*(a.top+1)-1]))),new p(r,o)}toJSON(){return{type:"cell",anchor:this.$anchorCell.pos,head:this.$headCell.pos}}static fromJSON(e,t){return new p(e.resolve(t.anchor),e.resolve(t.head))}static create(e,t,r=t){return new p(e.resolve(t),e.resolve(r))}getBookmark(){return new s(this.$anchorCell.pos,this.$headCell.pos)}}i.Y1.jsonID("cell",p)},340239:(e,t,r)=>{r.d(t,{Fn:()=>n,Zm:()=>i,li:()=>s,m9:()=>a});var o=r(877575);function n(e){return"row"===e.parent.type.spec.tableRole&&e.nodeAfter}function i(e){for(let t=e.nodeAfter,{pos:r}=e;t;t=t.firstChild,r++){const o=t.type.spec.tableRole;if("cell"===o||"header_cell"===o)return e.doc.resolve(r)}for(let t=e.nodeBefore,{pos:r}=e;t;t=t.lastChild,r--){const o=t.type.spec.tableRole;if("cell"===o||"header_cell"===o)return e.doc.resolve(r-t.nodeSize)}return null}function a(e){for(let t=e.depth-1;t>0;t--)if("row"===e.node(t).type.spec.tableRole)return e.node(0).resolve(e.before(t+1));return null}function s(e,t,r){const n=e.start(-1),i=o.rU.get(e.node(-1)).nextCell(e.pos-n,t,r);return null==i?null:e.node(0).resolve(n+i)}},1149:(e,t,r)=>{function o(e,t,r=1){if(!e.colspan)throw new Error("removeColSpan(): attrs.colspan not defined");const o={...e,colspan:e.colspan-r};return o.colwidth&&(o.colwidth=o.colwidth.slice(),o.colwidth.splice(t,r),o.colwidth.some((e=>e>0))||(o.colwidth=void 0)),o}function n(e){if(void 0===e.colspan)throw new Error("addColSpan: attrs.colspan is not defined");if("number"!=typeof e.colspan||Number.isNaN(e.colspan)||e.colspan<1)throw new Error(`addColSpan: attrs.colspan must be number >= 1, received: ${e.colspan}`)}function i(e,t,r=1){n(e);const o={...e,colspan:e.colspan+r};if(o.colwidth){o.colwidth=o.colwidth.slice();for(let e=0;e<r;e++)o.colwidth.splice(t,0,0)}return o}r.d(t,{H6:()=>o,S9:()=>n,hl:()=>i})},615013:(e,t,r)=>{function o(e){const{$head:t}=e.selection;for(let r=t.depth;r>0;r--)if("row"===t.node(r).type.spec.tableRole)return!0;return!1}function n(e,t){return e.depth===t.depth&&e.pos>=t.start(-1)&&e.pos<=t.end(-1)}r.d(t,{L:()=>o,y:()=>n})},898379:(e,t,r)=>{r.d(t,{n:()=>o});const o="media-file-card-view"}}]);
//# sourceMappingURL=93928.eGyApE1rpO.js.map