function watchVideo(videoURL){
  document.getElementById("videoPopup").style.display = "flex";
  document.getElementById("videoFrame").src = videoURL;
}

function closeVideo(){
  document.getElementById("videoPopup").style.display = "none";
  document.getElementById("videoFrame").src = "";
}
