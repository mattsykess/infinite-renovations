import {readFile} from 'node:fs/promises'
import {runCLI} from '@wp-playground/cli'
import assert from 'node:assert/strict'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
const zip = async name=>({resource:'literal',name,contents:new Uint8Array(await readFile('release/'+name))})
const wp=await runCLI({command:'server',port:9451,php:'8.3',wp:'7.2',workers:2,blueprint:{steps:[
 {step:'installTheme',themeData:await zip('infinite-renovations.zip'),options:{activate:true}},
 {step:'installPlugin',pluginData:await zip('infinite-estimates.zip'),options:{activate:true}},
 {step:'runPHP',code:`<?php
require '/wordpress/wp-load.php';
ir_create_pages();
update_option('show_on_front','page');
update_option('page_on_front',get_page_by_path('home')->ID);
wp_update_post(['ID'=>get_page_by_path('privacy-policy')->ID,'post_content'=>'<p>Editor smoke test</p>','post_status'=>'publish']);
$kitchen=get_page_by_path('services/kitchen-remodeling')->ID;
wp_update_post(['ID'=>$kitchen,'post_content'=>'<p>Kitchen smoke test</p>']);
$upload=wp_upload_bits('test.png',null,file_get_contents(get_template_directory().'/static/logo.png'));
$attachment=wp_insert_attachment(['post_mime_type'=>'image/png','post_title'=>'Test Photo','post_status'=>'inherit'],$upload['file'],$kitchen);
set_post_thumbnail($kitchen,$attachment);
ir_create_pages();
global $wp_rewrite;
$wp_rewrite->set_permalink_structure('/%postname%/');
flush_rewrite_rules();
wp_mkdir_p(WPMU_PLUGIN_DIR);
file_put_contents(WPMU_PLUGIN_DIR.'/ir-smoke.php', <<<'MOCK'
<?php
define('RESEND_API_KEY', 'fake');
define('ESTIMATE_FROM','test@example.com');
add_filter('pre_http_request',function($pre,$args,$url){
 if ($url !== 'https://api.resend.com/emails') return $pre;
 $body=json_decode($args['body'],true);
 $ok=$body['to']===['sales@infiniterenovations.com'] && str_contains($body['text'],'Test User');
 if (isset($_FILES['photo'])) $ok=$ok && !empty($body['attachments'][0]['content']);
 return ['response'=>['code'=>$ok ? 200 : 400], 'body'=>'{"id":"mock"}'];
},10,3);
MOCK);
`}
]}})
try {
const base='http://127.0.0.1:9451'
for(const path of ['/','/about/','/contact/','/privacy-policy/','/service-areas/','/completed-work/','/services/',...['kitchen-remodeling','bathroom-remodeling','basement-finishing','painting','flooring','home-repairs'].map(s=>'/services/'+s+'/'),'/missing/test/']){
const r=await fetch(base+path)
const h=await r.text()
console.log(path,r.status,h.length,h.match(/<h1[^>]*>[^<]*/)?.[0])
if(h.includes('__IR_')) console.log(h.match(/.{0,25}__IR_.{0,30}/g))
if(!h.includes('id="root"')) console.log(h.slice(-650))
assert.equal(r.status,path.includes('missing')?404:200)
assert.ok(h.includes('id="root"')&&!h.includes('__IR_')&&!h.includes('TO CONFIRM'))
if(path==='/services/kitchen-remodeling/') assert.ok(h.includes('Kitchen smoke test') && h.includes('data-service-image'))
if(path==='/privacy-policy/')assert.ok(h.includes('Editor smoke test'))
if(path==='/'){
assert.ok(h.includes('/wp-json/infinite/v1/estimate'))
const urls=Array.from(h.matchAll(/(?:src|href)=["']([^"']+\/themes\/infinite-renovations\/static\/[^"']+)["']/g),m=>m[1])
assert.ok(urls.some(u=>u.includes('.js'))&&urls.some(u=>u.includes('.css')))
for(const u of new Set(urls))assert.equal((await fetch(u)).status,200,u)
}
}
for(const [phone,expected,photo] of [['123',400],['8475551234',200],['8475551234',400,'fake'],['8475551234',200,'real']]){
const form=new FormData()
form.set('name','Test User')
form.set('phone',phone)
if(photo)form.set('photo',new Blob([photo==='real'?await readFile('public/logo.png'):'fake'],{type:'image/png'}),'image.png')
const r=await fetch(base+'/wp-json/infinite/v1/estimate',{method:'POST',body:form})
console.log('form',r.status,(await r.text()).slice(0,200))
assert.equal(r.status,expected)
}
if(process.env.IR_CHROME){
const {stdout}=await promisify(execFile)(process.env.IR_CHROME,['--headless','--disable-gpu','--user-data-dir='+process.env.TEMP+'/ir-wp-browser','--virtual-time-budget=4000','--dump-dom',base+'/contact/?service=bathroom'],{windowsHide:true,timeout:30000})
assert.ok(stdout.includes('infinite/v1/estimate')&&stdout.includes('name="service"')&&!stdout.match(/<button[^>]*class="access-launch"[^>]* hidden/))
console.log('Browser loaded contact page')
}
}finally{await wp[Symbol.asyncDispose]()}
