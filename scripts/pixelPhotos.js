$(document).ready(function () {
    const check = setInterval(() => {
  if ($(".header nav form").length) {
    $(".header nav form input").attr("placeholder","Photos Search")
    clearInterval(check);
  }
}, 100);
  const checkSidebar = setInterval(() => {
  if ($(".sidebar nav div ul").length) {
    $(".sidebar nav div ul .Photos").addClass("active")
    clearInterval(check);
  }
}, 100);
  const api_key = "pYxYTPz50QmgjqHA2sQDzTOMKya3O9gXSPRyiZOLWtb0U57No2Ui28UV";
   $(document).on("click",".logoutBtn",function() {
  localStorage.removeItem("token");
  window.location.href = "./login.html";
});let curatedPhotos = []
  $.ajax({
    type: "GET",
    url: "https://api.pexels.com/v1/curated?per_page=35",
    headers: {
      Authorization: api_key,
    },
    success: function (res) {
      console.log(res);
      if (res) {
        curatedPhotos = res.photos;
        displayImages(res.photos);
      }
    },
    error: function (err) {
      console.log(`error`);
    },
  });

  $(document).on("click",".searchBtn" ,function () {
    const search = $("#searchInput").val();
    if (search) {
      $.ajax({
        type: "GET",
        url: `https://api.pexels.com/v1/search?query=${search}&per_page=15`,
        headers: {
          Authorization: api_key,
        },
        success: function (res) {
          console.log(res);
          displayImages(res.photos);
        },
        error: function (err) {
          console.log(err);
        },
      });
    }
    else{
      displayImages(curatedPhotos)
    }
  });
  function displayImages(data) {
    const $container = $("#mainContent");
    $container.empty();

    data.forEach((photo) => {
      $container.append(`
      <div class="card d-inline-block mb-2 mx-3" data-large = "${photo.src.large2x}">
        <img src="${photo.src.medium}" class="card-img img-fluid" alt="Card Image">
        <div class="card-img-overlay d-flex align-items-end justify-content-end text-dark"><p class="m-0 bg-light p-1 rounded-1">${photo.photographer}</p></div>
      </div>
    `);
    });
    $container.imagesLoaded(function () {
      $container.masonry({
        itemSelector: ".card",
        percentPosition: true,
      });
    });
    $container.on("click", ".card", function (photo) {
      let largeSrc = $(this).data("large");
      $("#modalImage").attr("src", largeSrc);
      let modelElement = document.getElementById("openUpModel");
      let model = new bootstrap.Modal(modelElement);
      model.show();
    });
  }
  checkAccess();
function checkAccess() {
  token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "./Login.html";
  }
}
    
});
