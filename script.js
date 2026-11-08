let currentIndex = 0;
const images = document.querySelectorAll('.slider img');
const totalImages = images.length;
let autoSlideInterval;  // Variable to store the interval ID
let autoSlideDelay = 1000;  // Time in ms to wait before restarting auto-sliding (1 second)

function showImage(index) {
  // Adjust the translateX value to show the corresponding image
  const offset = -index * 100; // Move images left by 100% of their width
  document.querySelector('.slider').style.transform = `translateX(${offset}%)`;
}

// Function to start the auto-sliding
function startAutoSliding() {
  autoSlideInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % totalImages;  // Go to the next image, and loop back to the start when at the end
    showImage(currentIndex);
  }, 2000); // 500 milliseconds (0.5 seconds)
}

// Start auto-sliding when the page loads
startAutoSliding();

// Function to stop auto-slide (when user interacts with the slider)
function stopAutoSliding() {
  clearInterval(autoSlideInterval);  // Stop auto-sliding
}

// Navigation buttons (next and prev)
document.querySelector('.next').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % totalImages;  // Go to the next image
  showImage(currentIndex);
  stopAutoSliding(); // Stop auto-sliding immediately
  setTimeout(startAutoSliding, autoSlideDelay); // Restart auto-sliding after a delay
});

document.querySelector('.prev').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + totalImages) % totalImages;  // Go to the previous image
  showImage(currentIndex);
  stopAutoSliding(); // Stop auto-sliding immediately
  setTimeout(startAutoSliding, autoSlideDelay); // Restart auto-sliding after a delay
});

// Show the first image on page load
showImage(currentIndex);
let index = 0;  // Initial slide index
function moveSlide(direction) {
    const slides = document.querySelectorAll('.carousel img');  // Select all images in the carousel

    // Update the index based on the direction (1 for next, -1 for previous)
    index += direction;

    // If index exceeds the number of images, go back to the first image
    if (index >= slides.length) {
        index = 0;  // Loop back to the first image
    } else if (index < 0) {
        index = slides.length - 1;  // Loop back to the last image
    }

    // Apply CSS transform to move images based on the index
    const offset = -index * 100;  // Calculate the offset for the current image
    slides.forEach((slide) => {
        slide.style.transform = `translateX(${offset}%)`;  // Move the images
    });
}


//b2b freeze

document.addEventListener('DOMContentLoaded', () => {
  const listItems = document.querySelectorAll('.list-item');

  listItems.forEach((item) => {
    item.addEventListener('click', () => {
      listItems.forEach((el) => {
        if (el !== item) el.classList.remove('active');
      });

      item.classList.toggle('active');
    });
  });
});


var map = L.map('map').setView([30.033830, 31.210686], 13);  
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

L.marker([30.033830, 31.210686]).addTo(map)
    .bindPopup('AWTADALFAHD')
    .openPopup();

document.addEventListener("DOMContentLoaded", function () {
    const dropdowns = document.querySelectorAll('.navbar-nav .nav-item.dropdown');
    dropdowns.forEach(function(item) {
        const dropdownMenu = item.querySelector('.dropdown-menu');
        let isDropdownOpen = false;
        item.addEventListener('mouseenter', function() {
            if (!isDropdownOpen) {
                dropdownMenu.style.display = 'block';
                dropdownMenu.style.position = 'absolute';
                dropdownMenu.style.top = '100%'; 
                dropdownMenu.style.left = '0'; 
                dropdownMenu.style.width = '20vw'; 
                dropdownMenu.style.maxWidth = '20vw';
                dropdownMenu.style.zIndex = '9999'; 
                dropdownMenu.style.overflow = 'visible'; 
            }
        });

        item.addEventListener('mouseleave', function() {
            if (!isDropdownOpen) {
                dropdownMenu.style.display = 'none'; 
            }
        });

        item.addEventListener('click', function(event) {
            event.stopPropagation(); 
            isDropdownOpen = !isDropdownOpen;

            if (isDropdownOpen) {
                dropdownMenu.style.display = 'block';
                dropdownMenu.style.position = 'absolute';
                dropdownMenu.style.top = '100%';
                dropdownMenu.style.left = '0';
                dropdownMenu.style.width = '20vw';
                dropdownMenu.style.maxWidth = '20vw'; 
                dropdownMenu.style.zIndex = '9999'; 
                dropdownMenu.style.overflow = 'visible';
            } else {
                dropdownMenu.style.display = 'none'; 
            }
        });

        document.addEventListener('click', function() {
            if (isDropdownOpen) {
                isDropdownOpen = false;
                dropdownMenu.style.display = 'none'; 
            }
        });
    });

    $(".owl-carousel").owlCarousel({
        loop: true,
        margin: 10,
        nav: true,
        navText: [],
        autoplay: true,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            1000: {
                items: 2
            }
        }
    });

    $(".owl_carousel1").owlCarousel({
        loop: true,
        margin: 25,
        nav: true,
        navText: [],
        autoplay: true,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            1000: {
                items: 2
            }
        }
    });

    function openNav() {
        document.getElementById("mySidenav").style.width = "250px";
    }

    function closeNav() {
        document.getElementById("mySidenav").style.width = "0";
    }

    document.querySelectorAll('.circle-b2b').forEach(circle => {
        circle.addEventListener('click', (e) => {
            const targetId = circle.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);

            document.querySelectorAll('.circle-b3b').forEach(content => {
                content.style.display = 'none';
            });

            const rect = circle.getBoundingClientRect();
            const largerCircleSize = rect.width * 2;
            const offsetX = (largerCircleSize - rect.width) / 2;
            const offsetY = (largerCircleSize - rect.height) / 2;

            targetContent.style.left = `${rect.left - offsetX}px`;
            targetContent.style.top = `${rect.top - offsetY}px`;
            targetContent.style.width = `${largerCircleSize}px`;
            targetContent.style.height = `${largerCircleSize}px`;
            targetContent.style.display = 'flex';
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.circle-b2b') && !e.target.closest('.circle-b3b')) {
            document.querySelectorAll('.circle-b3b').forEach(content => {
                content.style.display = 'none';
            });
        }
    });

    document.querySelectorAll('.circle-b3b').forEach(content => {
        content.addEventListener('click', (e) => e.stopPropagation());
    });
});



