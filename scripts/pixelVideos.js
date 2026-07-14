$(document).ready(function () {
   const check = setInterval(() => {
  if ($(".header nav form").length) {
    $(".header nav form input").attr("placeholder","Video Search")
    clearInterval(check);
  }
}, 100);
  const checkSidebar = setInterval(() => {
  if ($(".sidebar nav div ul").length) {
    $(".sidebar nav div ul .Videos").addClass("active")
    clearInterval(check);
  }
}, 100);
  const api_key = "pYxYTPz50QmgjqHA2sQDzTOMKya3O9gXSPRyiZOLWtb0U57No2Ui28UV";
   $(document).on("click",".logoutBtn",function() {
  localStorage.removeItem("token");
  window.location.href = "./login.html";
});
let videos = []
 $.ajax({
    type: "GET",
    url: "https://api.pexels.com/v1/videos/popular",
    headers: {
      Authorization: api_key,
    },
    success: function (res) {
      console.log(res);
      if(res){
        videos = res.videos;
        displayVideo(res.videos);
      }
    },
    error: function (err) {
      console.log(`error`);
    },
  });
   function displayVideo(data) {
    console.log(data);
    const $container = $("#mainContent");
    $container.empty();

    data.forEach((item) => {
        let videoSrc = item.video_files.find(v => v.quality === "hd").link;
        let imgUrl = item.image;
      $container.append(`
      <div class="card mb-3" data-large = "${videoSrc}">
        <img src="${imgUrl}" class="card-img img-fluid" alt="Card Image">
        <div class="card-img-overlay d-flex align-items-end justify-content-end text-dark"><p class="m-0 bg-light p-1 rounded-1">${item.user.name}</p></div>
      </div>
    `);
    });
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
    $container.on("click", ".card", function (data) {
      let largeSrc = $(this).data("large");
      $(".video source").attr("src", largeSrc);
      $(".video")[0].load();
      let modelElement = document.getElementById("openUpModel");
      let model = new bootstrap.Modal(modelElement);
      model.show();
    });
  }

  $(document).on("click",".searchBtn" ,function () {
    const search = $("#searchInput").val();
    if (search) {
      $.ajax({
        type: "GET",
        url: `https://api.pexels.com/v1/videos/search?query=${search}&per_page`,
        headers: {
          Authorization: api_key,
        },
        success: function (res) {
          console.log(res);
          displayVideo(res.videos);
        },
        error: function (err) {
          console.log(err);
        },
      });
    }
    else{
      displayVideo(videos)
    }
  });
});