let overlay = document.querySelector(".galleryOverlay");
let imgBox = document.querySelector(".imgBox");
var img = document.querySelector(".imgBox img");
let gallery = document.querySelector("#gallery");
let close=document.querySelector(".imgBox span")

gallery.addEventListener("click", (e) => {
  let currentImgPath = e.target.src;
  if (currentImgPath !== undefined) {
    overlay.classList.add("galleryOverlayShow");
    imgBox.classList.add("imgBoxShow");
    img.src = currentImgPath;
    console.log(currentImgPath);
  }
});
close.addEventListener("click",()=>{
    overlay.classList.remove("galleryOverlayShow")
    imgBox.classList.remove("imgBoxShow")
})
overlay.addEventListener("click",()=>{
    overlay.classList.remove("galleryOverlayShow")
    imgBox.classList.remove("imgBoxShow")
})
