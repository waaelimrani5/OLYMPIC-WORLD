// games page search
$("#searchInput").on("keyup", function () {
    let value = $(this).val().toLowerCase();
    
    $(".sport-box").each(function () {
        $(this).toggle($(this).text().toLowerCase().includes(value));
    });
});



 // athlete page heart
 $(".btn-like").on("click", function () {
    const icon = $(this).find("i");

    icon.toggleClass("bi-suit-heart bi-suit-heart-fill");
    $(this).toggleClass("liked");
});


 // athlete page search
 $("#searchInput").on("input", function () {
    const filter = $(this).val().toLowerCase();

    $("#athleteContainer .athlete-card").each(function () {
        const name = $(this).find("p").text().toLowerCase();
        $(this).toggle(name.includes(filter));
    });
});



// news page button
$(document).ready(function(){
    $('[data-bs-target="#moreNews"]').on('click', function(){
        $(this).hide(); 
    });
  });