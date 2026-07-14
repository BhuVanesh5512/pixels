$(document).ready(function(){
  const check = setInterval(() => {
  if ($(".header nav form").length) {
    $(".header nav form").hide();
    clearInterval(check);
  }
}, 100);
  const checkSidebar = setInterval(() => {
  if ($(".sidebar nav div ul").length) {
    $(".sidebar nav div ul .homePage").addClass("active")
    clearInterval(check);
  }
}, 100);

      const api_key = "pYxYTPz50QmgjqHA2sQDzTOMKya3O9gXSPRyiZOLWtb0U57No2Ui28UV";
   $(document).on("click",".logoutBtn",function() {
  localStorage.removeItem("token");
  window.location.href = "./login.html";
});
let ids=[];
 $.ajax({
    type: "GET",
    url: "https://api.pexels.com/v1/collections/featured?per_page=1",
    headers: {
      Authorization: api_key,
    },
    success: function (res) {
      console.log(res);
      if (res) {
       ids=res.collections[0].id
       getHomePage(ids);
        
      }
      console.log(ids)
    },
    error: function (err) {
      console.log(`error`);
    },

  });
  function getHomePage(ids){
      $.ajax({
        type: "GET",
        url: `https://api.pexels.com/v1/collections/${ids}?per_page=15`,
        headers: {
          Authorization: api_key,
        },
        success: function (res) {
          console.log(res);
          displayImages(res.media);
        },
        error: function (err) {
          console.log(err);
        },
      });
  }

    
       function displayImages(data) {
    const $container = $("#mainContent");
    $container.empty();

   data.forEach((item) => {
  if (item.type === "Photo" && item.src) {
    let photo = item;
      $container.append(`
      <div class="card d-inline-block mb-2 mx-3" data-large = "${photo.src.large2x}">
        <img src="${photo.src.medium}" class="card-img img-fluid" alt="Card Image">
        <div class="card-img-overlay d-flex align-items-end justify-content-end text-dark"><p class="m-0 bg-light p-1 rounded-1">${photo.photographer}</p></div>
      </div>
    `);
         }  });
    $container.imagesLoaded(function () {
  if ($container.data("masonry")) {
    $container.masonry("reloadItems").masonry("layout");
  } else {
    $container.masonry({
      itemSelector: ".card",
      percentPosition: true,
    });
  }
});
             
  }
  $("#mainContent").on("click", ".card", function () {
  let largeSrc = $(this).data("large");
  $("#modalImage").attr("src", largeSrc);
  let model = new bootstrap.Modal(document.getElementById("openUpModel"));
  model.show();
});

  
})