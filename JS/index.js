var siteNameInput = document.getElementById("name");
var siteUrlInput = document.getElementById("burl")
var showBookmark = document.getElementById("showBookmark");
var close = document.querySelector(".fa-xmark");
var cardLayer = document.getElementById("cardLayer");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var searchBookmark = document.getElementById("searchBookmark");
var getIndex;
var storageBookmark;
if (localStorage.getItem("bookmark") !== null) {
    storageBookmark = JSON.parse(localStorage.getItem("bookmark"));
    displayBookmark(storageBookmark);
}
else {
    storageBookmark = [];
}
function addInput() {
    if (validForm(siteNameInput)
        && validForm(siteUrlInput)) {
        var bookmarkInput = {
            name: siteNameInput.value,
            url: siteUrlInput.value
        }
        storageBookmark.push(bookmarkInput);
        localStorage.setItem("bookmark", JSON.stringify(storageBookmark));
        console.log(storageBookmark);

        displayBookmark(storageBookmark);
        clearBookmark();
    }
    else {
        cardLayer.classList.remove("d-none");
    }
}
function clearBookmark() {
    siteNameInput.value = "";
    siteUrlInput.value = "";
}
function displayBookmark(arr) {
    var cartoon = ``;
    for (var i = 0; i < arr.length; i++) {
        cartoon += `
        <tr>
            <td>${i}</td>
            <td>${arr[i].name}</td>
            <td><button onclick="setForm(${i})" class="btn btn1"><i class="fa-solid fa-eye pe-2"></i> Update</button></td>
            <td><a href="${arr[i].url}" target="_blank"><button onclick="" class="btn btn2"><i class="fa-solid fa-eye pe-2"></i> Visit</button></a></td>
            <td><button onclick="deleteBookmark(${i})" class="btn btn3"><i class="fa-solid fa-trash-can"></i> Delete</button></td>
        </tr>
        
        `
    }
    showBookmark.innerHTML = cartoon;
}
function deleteBookmark(index) {
    if (updateBtn.classList.contains("d-none")) {
        storageBookmark.splice(index, 1);
        localStorage.setItem("bookmark", JSON.stringify(storageBookmark));
        displayBookmark(storageBookmark);
    }
    else {
        alert("You cannot delete it when you update another element...  ")
    }
}

function validForm(element) {
    var regex = {
        name: /^[a-zA-Z0-9-]{3,10}$/,
        burl: /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/,
    }
    if (regex[element.id].test(element.value)) {
        element.nextElementSibling.classList.add("d-none");
        element.classList.remove("is-invalid");
        element.classList.add("is-valid");
        return true;
    }
    else {
        element.nextElementSibling.classList.remove("d-none");
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
        return false;
    }

}
cardLayer.addEventListener("click", function (eventInfo) {
    cardLayer.classList.add("d-none");
})
cardLayer.firstElementChild.addEventListener("click", function (eventInfo) {
    eventInfo.stopPropagation();
})
close.addEventListener("click", function (eventInfo) {
    cardLayer.classList.add("d-none");
})
document.addEventListener("keyup", function (eventInfo) {
    if (eventInfo.key == "Escape") {
        cardLayer.classList.add("d-none");
    }
})

function setForm(setIndex) {
    siteNameInput.value = storageBookmark[setIndex].name;
    siteUrlInput.value = storageBookmark[setIndex].url;
    addBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
    getIndex = setIndex;
}
function getForm() {
    storageBookmark[getIndex].name = siteNameInput.value;
    storageBookmark[getIndex].url = siteUrlInput.value;
    localStorage.setItem("bookmark", JSON.stringify(storageBookmark));
    addBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
    displayBookmark(storageBookmark);
    clearBookmark();
}

function searchSite() {

    var searchList = [];
    for (var i = 0; i < storageBookmark.length; i++) {
        if (storageBookmark[i].name.toLowerCase().includes(searchBookmark.value.toLowerCase())) {
            searchList.push(storageBookmark[i]);
        } 
       
    }
             if (searchList.length == 0) {
        showBookmark.innerHTML = `
            <tr>
                <td colspan="5">No Match</td>
            </tr>
    `
    }
    else{

        displayBookmark(searchList);
    }
   
}