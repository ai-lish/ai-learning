(function(root,factory){
  var api=factory();
  if(typeof module==='object' && module.exports) module.exports=api;
  else root.RetestAnswerOnPaper=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  // Keep the original question blocks and scoring steps intact; only associate them for display.
  function units(result){
    var units=[], current=null, pending=[];
    (result.paperPages||[]).forEach(function(page){
      (page.blocks||[]).forEach(function(block){
        if(block.kind==='spacer') return;
        if(block.kind==='answerHeading' || block.kind==='formulaBox'){
          pending.push(block); return;
        }
        if(block.kind==='question' && (!current || String(block.number)!==current.number)){
          current={number:String(block.number),blocks:pending.concat([block]),steps:[]};
          pending=[]; units.push(current); return;
        }
        if(current) {current.blocks.push.apply(current.blocks,pending);pending=[];current.blocks.push(block);}
        else pending.push(block);
      });
    });
    if(pending.length && current) current.blocks.push.apply(current.blocks,pending);
    if(!units.length) return units;
    var numbers=new Set(units.map(function(u){return u.number;})), byNumber={};
    units.forEach(function(u){byNumber[u.number]=u;});
    var active=units[0].number;
    (result.answerSteps||[]).forEach(function(step){
      var explicit=String(step.question||'').match(/^\d+/);
      var printed=String(step.text||'').match(/^\s*(\d+)(?:[.．]|\([a-z]\)|（[a-z]）|　)/);
      if(explicit && numbers.has(explicit[0])) active=explicit[0];
      else if(printed && numbers.has(printed[1])) active=printed[1];
      byNumber[active].steps.push(step);
    });
    return units;
  }
  return {units:units};
});
