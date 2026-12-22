const { chromium } = require('playwright'); const fs=require('fs');
const FONTS=fs.readFileSync(__dirname+'/fonts.css','utf8');
const FRONT_CSS=FONTS+`
#wpadminbar,header.wp-block-template-part,footer.wp-block-template-part,.wp-block-post-title{display:none!important}
html{margin-top:0!important} body{background:#0B0D0E!important}
main,.wp-site-blocks,main>*,.entry-content{margin:0!important;padding:0!important;max-width:none!important}
.wp-block-post-content>*{margin-block:0!important}
.wp-block-cover.alignfull{min-height:1000px!important;width:1600px!important;max-width:none!important;margin:0!important;font-family:SG,sans-serif}
.wp-block-cover h1,.wp-block-cover h2,.wp-block-cover h3{font-family:SG,sans-serif!important;font-weight:700!important;letter-spacing:-.02em}
.wp-block-cover p{font-family:SG,sans-serif!important}
.wp-block-cover .scroll-text{font-family:SG,sans-serif!important;font-weight:600;font-size:18px!important;margin-top:12px}
.wp-block-search{display:none!important}
.still .scroll-indicator svg,.still .scroll-indicator svg *{animation:none!important}
`;
(async()=>{
 const bp=fs.readFileSync(__dirname+'/blueprint.json','utf8');
 const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1600,height:1000},deviceScaleFactor:1.2}); const p=await ctx.newPage();
 await p.goto('https://playground.wordpress.net/#'+encodeURIComponent(JSON.stringify(JSON.parse(bp))));
 let wp; for(let i=0;i<120;i++){ await p.waitForTimeout(2000); wp=p.frames().find(f=>/scope:/.test(f.url())&&/wp-admin/.test(f.url())); if(wp) break; }
 const site=new URL(wp.url()).href.replace(/wp-admin\/.*$/,'');
 const e=await ctx.newPage();
 await e.goto(site+'wp-admin/post-new.php?post_type=page');
 await e.waitForFunction(()=>window.wp&&wp.blocks&&wp.data&&wp.blocks.getBlockType('scroll-indicator/scroll-indicator'),null,{timeout:90000});
 await e.waitForTimeout(2000);
 const links=await e.evaluate(async()=>{
  try{wp.data.dispatch('core/preferences').set('core/edit-post','welcomeGuide',false);wp.data.dispatch('core/preferences').set('core','fixedToolbar',true);}catch(x){}
  const c=wp.blocks.createBlock, SI='scroll-indicator/scroll-indicator';
  const INK='#0B0D0E',GRAPH='#141719',BONE='#ECEDE9',ASH='#8C9390',EMBER='#FF7A45',MIST='#A7BAC4';
  const tc=t=>({color:{text:t}});
  const cover=(inner,cls='',bg=INK,extra={})=>c('core/cover',{align:'full',className:cls,customOverlayColor:bg,dimRatio:100,minHeight:1000,minHeightUnit:'px',isDark:true,contentPosition:'center center',...extra},inner);
  const H=(t,l,size,color=BONE)=>c('core/heading',{level:l,textAlign:'center',content:t,style:{...tc(color),typography:{textAlign:'center',fontSize:size,lineHeight:'1.05'}}});
  const P=(t,size='22px',color=ASH)=>c('core/paragraph',{align:'center',content:t,style:{...tc(color),typography:{textAlign:'center',fontSize:size}}});
  const sp=h=>c('core/spacer',{height:h});
  const si=a=>c(SI,{hideAfterScrolling:false,...a});
  const row=items=>c('core/columns',{style:{spacing:{blockGap:{left:'24px'}}}},items.map(i=>c('core/column',{},[i])));
  const hero=(icon,text,extra={})=>cover([H('Field notes from the coast',1,'88px'),P('A long read in six parts, with photographs from a year spent walking the shoreline.'),sp('150px'),c(SI,{iconType:icon,iconSize:'custom',customSizeValue:'64px',customText:text,scrollTarget:'next-block',style:tc(EMBER),...extra})]);
  const icons=[['mouse','Mouse'],['arrow-down','Arrow'],['chevron-bounce','Chevron'],['scroll-dots','Dots'],['hand-point','Hand'],['arrow-circle','Arrow in circle'],['chevron-cascade','Cascading chevrons'],['swipe-up','Swipe up'],['line-dot','Line and dot']];
  const ic=([t,l],col=BONE)=>si({iconType:t,iconSize:'custom',customSizeValue:'72px',customText:l,style:tc(col)});
  const card=(bg,fg,title,icon,label)=>c('core/group',{style:{color:{background:bg,text:fg},border:{radius:'20px'},spacing:{padding:{top:'64px',bottom:'56px',left:'32px',right:'32px'}},dimensions:{minHeight:'520px'}},layout:{type:'flex',orientation:'vertical',justifyContent:'center',verticalAlignment:'space-between'}},[
     c('core/heading',{level:3,textAlign:'center',content:title,style:{...tc(fg),typography:{textAlign:'center',fontSize:'40px',lineHeight:'1.1'}}}),
     si({iconType:icon,iconSize:'custom',customSizeValue:'64px',customText:label,style:tc(fg)})]);
  const blocks=[
   hero('chevron-cascade','Keep reading'),
   cover([H('Nine icons, one block',2,'64px'),P('Every icon is an inline SVG that takes the block’s text color.'),sp('72px'),
     row(icons.slice(0,5).map(x=>ic(x))),sp('48px'),row(icons.slice(5).map(x=>ic(x,EMBER)))],'still'),
   cover([H('Pick the cue that fits the page',2,'64px'),sp('64px'),
     row([card(GRAPH,BONE,'Spring collection','mouse','Scroll'),card(EMBER,INK,'Book a table tonight','chevron-cascade','See the menu'),card(BONE,INK,'Annual report 2026','arrow-circle','Read on')])],'still'),
   cover([H('Any size, any color',2,'64px'),P('Four presets plus any CSS size. Color comes from the block’s text color setting.'),sp('72px'),
     row([['S','Small'],['M','Medium'],['L','Large'],['XL','Extra large'],['custom','128px']].map(([s,l])=>si({iconType:'chevron-bounce',iconSize:s,customSizeValue:'128px',customText:l,style:tc(BONE)}))),sp('56px'),
     row([[EMBER,'Ember'],[BONE,'Bone'],[MIST,'Mist'],[ASH,'Ash'],['#7BD88F','Any color']].map(([col,l])=>si({iconType:'scroll-dots',iconSize:'custom',customSizeValue:'56px',customText:l,style:tc(col)})))],'still'),
   c('core/group',{anchor:'part-one',layout:{type:'constrained'}},[c('core/heading',{content:'Part one: Low tide'})]),
  ];
  const phone=[cover([H('Field notes from the coast',1,'52px'),P('A long read in six parts.','19px'),sp('260px'),c(SI,{iconType:'swipe-up',iconSize:'custom',customSizeValue:'64px',customText:'Swipe up',scrollTarget:'next-block',style:tc(EMBER)})]),c('core/group',{},[c('core/heading',{content:'Part one'})])];
  const mk=async(title,bl)=>(await wp.apiFetch({path:'/wp/v2/pages',method:'POST',data:{title,status:'publish',content:wp.blocks.serialize(bl)}})).link;
  const out={main:await mk('Gallery',blocks),phone:await mk('Phone',phone)};
  // editor page content
  wp.data.dispatch('core/block-editor').resetBlocks([hero('line-dot','Keep reading'),c('core/group',{anchor:'part-one',layout:{type:'constrained'}},[c('core/heading',{content:'Part one: Low tide'})])]);
  wp.data.dispatch('core/editor').editPost({title:'Field notes from the coast',status:'publish'});
  return out;
 });
 console.log(links);
 // front shots
 const f=await ctx.newPage(); await f.goto(links.main); await f.waitForTimeout(2500);
 await f.addStyleTag({content:FRONT_CSS}); await f.evaluate(()=>document.fonts.ready); console.log('stray', await f.evaluate(()=>{const n=document.elementFromPoint(1550,955);return n&&n.outerHTML.slice(0,300)})); await f.waitForTimeout(800);
 const covers=f.locator('.wp-block-cover.alignfull');
 console.log('covers',await covers.count(), await covers.first().evaluate(n=>n.getBoundingClientRect().width+'x'+n.getBoundingClientRect().height));
 await f.evaluate(()=>scrollTo(0,0)); await f.waitForTimeout(600);
 await f.screenshot({path:'f1-hero.png'});
 for(const [i,n] of [[1,'f2-icons'],[2,'f3-cards'],[3,'f5-sizes']]){ await covers.nth(i).screenshot({path:n+'.png'}); }
 // phone
 const ph=await ctx.newPage(); await ph.setViewportSize({width:390,height:844});
 await ph.goto(links.phone); await ph.waitForTimeout(2500); await ph.addStyleTag({content:FRONT_CSS.replace('min-height:1000px!important;width:1600px!important','min-height:844px!important;width:390px!important')}); await ph.evaluate(()=>document.fonts.ready); await ph.waitForTimeout(800);
 await ph.evaluate(()=>scrollTo(0,0)); await ph.screenshot({path:'phone.png'});
 // editor shots
 await e.evaluate(()=>wp.data.dispatch('core/editor').savePost());
 await e.waitForFunction(()=>!wp.data.select('core/editor').isSavingPost()&&!wp.data.select('core/editor').isEditedPostDirty(),null,{timeout:30000});
 const id=await e.evaluate(()=>wp.data.select('core/block-editor').getBlocks()[0].innerBlocks.slice(-1)[0].clientId);
 await e.evaluate(id=>{wp.data.dispatch('core/block-editor').selectBlock(id); wp.data.dispatch('core/edit-post').openGeneralSidebar('edit-post/block');document.querySelectorAll('.components-snackbar').forEach(n=>n.remove());wp.data.dispatch('core/notices').removeAllNotices&&wp.data.dispatch('core/notices').removeAllNotices('snackbar');},id);
 await e.waitForTimeout(1500);
 const ins=e.locator('.block-editor-block-inspector');
 const toggle=async t=>{await ins.locator('.components-panel__body-toggle',{hasText:new RegExp('^'+t+'$')}).click(); await e.waitForTimeout(600);};
 await e.screenshot({path:'e6-settings.png'});
 await e.evaluate(id=>wp.data.dispatch('core/block-editor').updateBlockAttributes(id,{scrollTarget:'anchor',scrollAnchor:'part-one',scrollOffset:80}),id);
 await toggle('Settings'); await toggle('Scroll behavior'); await e.screenshot({path:'e7-scroll.png'});
 await toggle('Scroll behavior');
 await e.evaluate(id=>wp.data.dispatch('core/block-editor').updateBlockAttributes(id,{animationStyle:'pulse',animationSpeed:'slow',animationRepeat:'three'}),id);
 await toggle('Animation'); await e.screenshot({path:'e8-anim.png'});
 await toggle('Animation');
 await e.evaluate(id=>wp.data.dispatch('core/block-editor').updateBlockAttributes(id,{positionMode:'absolute',absoluteX:86,absoluteY:62,iconType:'arrow-circle',customText:'Read on'}),id);
 await toggle('Position'); await e.waitForTimeout(800); await e.screenshot({path:'e9-position.png'});
 await b.close();
})().catch(e=>{console.log('ERR',e.message);process.exit(1)});
