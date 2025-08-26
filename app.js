// function lessmore(){
//     // let dots = document.getElementById('dots');
//     let invisible = document.getElementById('invisible');
//     let bth = document.getElementById('bth')
//     if(  invisible.style.display === 'none'){
//         // dots.style.display = 'none'
//         // dots.style.display != 'none'
//         invisible.style.display = 'inline'
//         bth.innerHTML = 'Read Less'

//     }
//     else{
//         // dots.style.display= 'inline'
//          invisible.style.display = 'none'
//         bth.innerHTML = 'Read More'
//     }
// }

  // function lessmore(btn) {
  //     let article = btn.closest(".article"); 
  //     let dots = article.querySelector(".dots");
  //     let moreText = article.querySelector(".more-text");

  //     if (moreText.style.display === "inline") {
  //       moreText.style.display = "none";
  //       dots.style.display = "inline";
  //       btn.innerHTML = "Read More";
  //     } else {
  //       moreText.style.display = "inline";
  //       dots.style.display = "none";
  //       btn.innerHTML = "Read Less";
  //     }
  //   }
function lessmore(){
  // let article = document.getElementById('article');
  let moretext =document.getElementById('moretext');
  let btn = document.getElementById('btn');

  if(moretext.style.display === 'inline'){
    moretext.style.display = 'none'
    btn.textContent = 'Read More'

  }
  else{
    moretext.style.display = 'inline';
    btn.textContent = 'Read Less'

  }
}



function  extra(){
  let exportparts = document.getElementById('exportparts');
  let btn2 = document.getElementById('btn2');
  if(exportparts.style.display ===  'inline'){
    exportparts.style.display = 'none'
    btn2.textContent = 'Read More'

  }
  else{
    exportparts.style.display = 'inline';
    btn2.textContent = 'Read Less'

  }

}
function extrapara(){
  let extrapara = document.getElementById('extrapara');
  let btn3 = document.getElementById('btn3');
  if(extrapara.style.display ===  'inline'){
    extrapara.style.display = 'none'
    btn2.textContent = 'Read More'

  }
  else{
    extrapara.style.display = 'inline';
    btn2.textContent = 'Read Less'

  }
}