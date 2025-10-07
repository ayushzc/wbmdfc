const bar = document.getElementById('bar');
const nav = document.getElementById('navbar');
const close = document.getElementById('close');
const dropdowns = document.querySelectorAll('.dropdown');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    });
}


document.addEventListener("DOMContentLoaded", function() {
    const newsList = document.getElementById('news-list');
    const newsContainer = document.querySelector('.news-container');
    const newsItems = newsList.getElementsByTagName('li');
    let scrollSpeed = 50; // Milliseconds per step. Lower is faster.
    let scrollStep = 1; // Pixels to move each step.

    function scrollNews() {
        // Move the list up
        newsList.style.transform = `translateY(-${scrollStep}px)`;
        scrollStep++;

        // Check if the first item has scrolled out of view
        if (scrollStep >= newsItems[0].offsetHeight) {
        // Append the first item to the end of the list
        const firstItem = newsList.removeChild(newsItems[0]);
        newsList.appendChild(firstItem);

        // Reset the scroll position
        newsList.style.transform = `translateY(0)`;
        scrollStep = 1;
        }
    }

    // Set an interval to call the scrolling function
    let newsInterval = setInterval(scrollNews, scrollSpeed);

    // Optional: Pause scrolling on hover
    newsContainer.addEventListener('mouseenter', () => {
        clearInterval(newsInterval);
    });

    newsContainer.addEventListener('mouseleave', () => {
        newsInterval = setInterval(scrollNews, scrollSpeed);
    });
});

function matchHeights() {
    const navPills = document.getElementById('v-pills-tab');
    const tabContent = document.getElementById('v-pills-tabContent');

    if (window.innerWidth >= 768) { // md breakpoint in Bootstrap
        const navHeight = navPills.offsetHeight;
        tabContent.style.height = `${navHeight}px`;
    } else {
        tabContent.style.height = 'auto'; // Reset height on smaller screens
    }
}

// Adjust heights on page load and window resize
window.addEventListener('load', matchHeights);
window.addEventListener('resize', matchHeights);

document.addEventListener('DOMContentLoaded', () => {
            // Data for testimonials
            const testimonials = [
                {
                    text: "This platform changed my life – the process was so simple and I got my loan without stress. This platform changed my life – the process was so simple and I got my loan without stress.",
                    author: "Mohd Saqib",
                    details: "B.Tech, JU"
                },
                {
                    text: "I couldn't believe how fast the approval came through. The guidance from the education supervisors was invaluable. I highly recommend this to every student in need.",
                    author: "Priya Sharma",
                    details: "M.Sc, CU"
                },
                {
                    text: "As a female student from a rural area, getting financial support was always a challenge. This platform made it possible for me to pursue my dreams. Thank you!",
                    author: "Raj Das",
                    details: "B.A. Hons, BU"
                },
                {
                    text: "The transparency and lack of hassle were the best parts. Everything is online, and the support team is always ready to help. A fantastic initiative for students.",
                    author: "Rahul Kumar",
                    details: "MBBS, WBUHS"
                }
            ];

            // DOM elements
            const testimonialTextEl = document.getElementById('testimonial-text');
            const testimonialAuthorEl = document.getElementById('testimonial-author');
            const testimonialDetailsEl = document.getElementById('testimonial-details');
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');

            const testimonialElements = [testimonialTextEl, testimonialAuthorEl, testimonialDetailsEl];

            let currentIndex = 0;

            // Function to update the testimonial display with a fade effect
            function showTestimonial(index) {
                const testimonial = testimonials[index];
                
                // Fade out
                testimonialElements.forEach(el => el.classList.add('fade-out'));

                setTimeout(() => {
                    // Update content
                    testimonialTextEl.textContent = testimonial.text;
                    testimonialAuthorEl.textContent = testimonial.author;
                    testimonialDetailsEl.textContent = testimonial.details;
                    
                    // Fade in
                    testimonialElements.forEach(el => {
                        el.classList.remove('fade-out');
                        el.classList.add('fade-in');
                    });
                    // Remove fade-in class after animation to allow it to be re-triggered
                     setTimeout(() => {
                        testimonialElements.forEach(el => el.classList.remove('fade-in'));
                    }, 300);

                }, 300); // This delay should match the transition duration
            }

            // Event Listeners for buttons
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % testimonials.length;
                showTestimonial(currentIndex);
            });

            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
                showTestimonial(currentIndex);
            });

            // Initial display
            showTestimonial(currentIndex);
        });

        $(document).ready(function(){
        // Place the news widget into the first slide's column
        const newsWidgetHtml = $('.news-widget-container').html();
        $('.banner-carousel .item:first-child .col-md-5').html(newsWidgetHtml);

        $('.banner-carousel').owlCarousel({
            items: 1, // Show only one item at a time
            loop: true, // Create an infinite loop
            margin: 0, // No space between items
            nav: true, // Show next/prev navigation
            dots: false, // Show navigation dots
            autoplay: true, // Enable autoplay
            autoplayTimeout: 3000, // Autoplay interval in milliseconds (5 seconds)
            autoplayHoverPause: true, // Pause on hover
            animateOut: 'fadeOut' // Use a fade effect for transition
        });
    });

    // Tabs Box
	if($('.tabs-box').length){
		$('.tabs-box .tab-buttons .tab-btn').on('click', function(e) {
			e.preventDefault();
			var target = $($(this).attr('data-tab'));
			
			if ($(target).is(':visible')){
				return false;
			}else{
				target.parents('.tabs-box').find('.tab-buttons').find('.tab-btn').removeClass('active-btn');
				$(this).addClass('active-btn');
				target.parents('.tabs-box').find('.tabs-content').find('.tab').fadeOut(0);
				target.parents('.tabs-box').find('.tabs-content').find('.tab').removeClass('active-tab');
				$(target).fadeIn(300);
				$(target).addClass('active-tab');
			}
		});
	}
