// problem when we click on our bars icon nothing happens

// goal:we want our mobile menu to open when we click on the bars icon

// solution:  need the change the display property from NONE to Flex using a click event in the mobile menu.

// steps:
// 1. select the bars icon
// 2. select the mobile nav
// 3. create a click event listener.

const mobileNav = () => {
  const barsBtn = document.querySelector('#bars-btn');
  const mobileNav = document.querySelector('#mobile-nav');
  const closeBtn = document.querySelector('#close-btn');

  const handleBarsBtn = () => (mobileNav.style.display = 'flex');
  const handleCloseBtn = () => (mobileNav.style.display = 'none');

  barsBtn.addEventListener('click', handleBarsBtn);
  closeBtn.addEventListener('click', handleCloseBtn);
};

export default mobileNav;
