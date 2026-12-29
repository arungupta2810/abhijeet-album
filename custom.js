(function($){
  const total=62;
  let current=0;
  let touchX=0;
  let touchY=0;
  let toastTimer;
  const pad=n=>String(n).padStart(2,'0');
  const imagePath=n=>`images/${pad(n)}.jpg`;

  for(let i=0;i<total;i++){
    const $slide=$('<div>',{class:'slide','data-index':i,'aria-hidden':'true'});
    $('<img>',{src:imagePath(i),alt:`Image ${pad(i+1)}`,draggable:false}).appendTo($slide);
    $('#sliderTrack').append($slide);
  }

  function showSlide(index){
    current=(index+total)%total;
    $('#sliderTrack .slide').each(function(i){
      const offset=(i-current+total)%total;
      $(this).toggleClass('active',offset===0).toggleClass('prev',offset===total-1).toggleClass('next',offset===1).attr('aria-hidden',offset===0?'false':'true');
    });
    $('#slideCount').text(`${pad(current+1)} / ${pad(total)}`);
  }
  function next(){showSlide(current+1)}
  function previous(){showSlide(current-1)}
  function shareCurrent(){
    const imageUrl=new URL(imagePath(current),window.location.href).href;
    if(navigator.share){
      navigator.share({title:`Image ${pad(current+1)}`,url:imageUrl}).catch(()=>{});
      return;
    }
    if(navigator.clipboard&&window.isSecureContext){
      navigator.clipboard.writeText(imageUrl).then(showToast).catch(showToast);
    }else{
      const input=document.createElement('textarea');input.value=imageUrl;input.style.position='fixed';input.style.opacity='0';document.body.appendChild(input);input.select();try{document.execCommand('copy')}catch(error){}input.remove();showToast();
    }
  }
  function showToast(){
    $('#shareToast').addClass('visible');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>$('#shareToast').removeClass('visible'),1800);
  }

  $('#nextButton').on('click',next);
  $('#previousButton').on('click',previous);
  $('#shareButton').on('click',shareCurrent);
  $('#sliderTrack').on('click','.slide',function(){const index=Number($(this).data('index'));if(index!==current)showSlide(index);});
  $(document).on('keydown',function(event){if(event.key==='ArrowRight')next();if(event.key==='ArrowLeft')previous();});
  $('#sliderTrack').on('touchstart',function(event){const touch=event.originalEvent.changedTouches[0];touchX=touch.clientX;touchY=touch.clientY;});
  $('#sliderTrack').on('touchend',function(event){const touch=event.originalEvent.changedTouches[0];const dx=touch.clientX-touchX;const dy=touch.clientY-touchY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){dx<0?next():previous();}});
  showSlide(0);
})(jQuery);
