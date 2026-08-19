window.PS1_DATA={s:"psi-social-1-2026",r:[{"i":"7o3o36","c":"6VUfY8WIWwibZZBHbHWWp+QitHsghajKQb/KBPytz8H1Du0jzwb5I0Lp99OOG47C16V5k/JI4UFBgJ2FJFCeOUA9yajrrd0="},{"i":"usquix","c":"C+bULfmEqzefK0oFBe6z5fYM3ZoHnrFKbdOgN2uLRvY53xHprSLBXzhboyNC+8AfovLMkwCQB/wh0AoUooInwjFH"},{"i":"1so4ue","c":"N9TZl9taVyE17aaFu5tAMh443tsWFBI8NQPFovx/o/GAOv1xPpuwDu6lvmghaAno8KGqs7IGEC9kynn0"},{"i":"1fqom32","c":"3nOo7vAJsQ8ZA0/Ds0fQg3YrRG6bmAl4gHIaubsPkofcyBOK5894ZOiJhROnK8dJYoCvxMAc8w=="},{"i":"19ualj3","c":"tIJFSTitK+tPKe6aZlma2lnQDWnMfIkEjdH8fIs5FF6FRr+6S7O4aQfRxtzpkDPGu/htMvk5"},{"i":"1prua92","c":"EdnZnhtECB9iVAraxNjEbzSpyRmbzTC8zYvJmk19j5aRH2teNIMKmQZj12yVA5j0P0kac6DHrmzCB86fkkcmb+xdx5x8"},{"i":"1qb1xdl","c":"TegXIsIWfpAYzoGwXkqBUZLNfraZyVnI9KQGSFW0khVh6Z1EKnKuR9aAhomUHaXMzkzhRZHLRXZrvjXSFkCNsbuUEeo="},{"i":"1ob4ogy","c":"VRCtmNAL8GHm7/hdPB0hQcAHzbInGqtHTXhg+1XPimX+SLBtklZViTR7JYUb9XnROb2YD63cuJg3Hw=="},{"i":"1r2bf9n","c":"Wn9kihdIsRMOq0aM3MHVx8Mxk9HA2SWt4I3AeVd8ui5pEhc66ii/W1imvKOM2fG8amJGZBN6bWhGTdbs4YG0"},{"i":"timgfq","c":"5vI9sJcTxlPMAtteYYIHovvVglkm99DuR9tyxHA2uLCCcAX2rMYzZDR+ps1+PG8YReNhzHBzaZK5K9jEXrAdGa5ZBUytCw=="},{"i":"sgv3qr","c":"NCjMCJWTebaU54uN1l4eVoW+ppKz9UWOMpClw+a2fc8Nrt7V3NrbOieRAD1MjsNPjZheCqTKr5JoqTT+7oM4BGU8V88RIWk6gOjPpZYY"},{"i":"lhe01t","c":"OyXNOhOHXtLhy7huOzdcoX4EQXNJD00/WRASSu0UjItWNTHFpm9Ve9rpasBu1EGYQe9fn+WPLY5vUCpk"},{"i":"1hl8ik6","c":"39/Rwv8afhevD30B1tBpPIy2hc36Zpu4vfsER6bXPoK+B3gUNgSePcT00I32KDOqGIxMyI5J5o9gYBYInBQN5uufwy0="},{"i":"1w8rvhc","c":"VVidNN3O2DELf4jzogCc35XIjLCN4PT1rPbPO2yEe0xlTLBYnFbCXtUOdFr0h8h/4hduVQYj4dghcNuF"},{"i":"qf2o3v","c":"qKVse4MnGOOALQn6b7YqNkwy3KrJt6psGrlbQ7IOUMDmsFY3sKd6K2EzS7N900xoFB5QiBzs5f+KQYZ9k+DOC9M="},{"i":"16nft2e","c":"tEgZl7avBccZS5QlXFVsQyzOTNpyCTpV3UVIBJpfJsdOISjyJNhObRUIpdvPy8A64RO9/iQ/1HPxbIXougfsjrzqIg=="},{"i":"18zrc6t","c":"pQ5AY2k16JF5roQXNv5sWEMktezkpdoljrAn4e0SdZRrkyHwPFDPMbphgdGmx8OzEMXf/Gt/VM4Wl4yCvnc83Qo="}]};
window.PS1_CFG=[{"k":"Prueba I","w":25,"labels":["P1","P2","P3","P4"],"max":2,"d":0},{"k":"Prueba II","w":25,"labels":["P1","P2","P3"],"max":2,"d":1},{"k":"Evaluación III","w":20,"pend":true,"sub":"E1 40% · E2 60%"},{"k":"Ejercicios","w":30,"pend":true}];
window.PS1_BUILD=function(rec){
  var ev=window.PS1_CFG.map(function(e){
    if(e.pend) return {k:e.k,w:e.w,pend:true,sub:e.sub||''};
    var vals=rec[e.d+1]||[],pts=0,max=0;
    var items=e.labels.map(function(l,i){
      var v=(vals[i]===undefined?null:vals[i]);
      if(v!==null){pts+=v;max+=e.max;}
      return [l,v,e.max];
    });
    pts=Math.round(pts*10)/10;
    return {k:e.k,w:e.w,items:items,pts:pts,max:max,nota:Math.round((pts+1)*10)/10};
  });
  var done=ev.filter(function(e){return !e.pend;});
  var wDone=done.reduce(function(a,e){return a+e.w;},0);
  var parcial=wDone? done.reduce(function(a,e){return a+e.nota*e.w;},0)/wDone : 0;
  return {n:rec[0],ev:ev,wDone:wDone,parcial:Math.round(parcial*1000)/1000};
};
