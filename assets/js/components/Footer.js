export function Footer() {
  return `
  <footer class="p-4 bg-white md:p-8 lg:p-10 dark:bg-gray-800">
  <div class="mx-auto max-w-screen-xl text-center">
      <a href="#" class="flex justify-center items-center text-2xl font-semibold text-white dark:text-white">  
      </a>
      <ul class="flex flex-wrap justify-center items-center mb-6 text-gray-800 dark:text-white">
          <li>
              <a href="/about.html" class="mr-4 hover:underline md:mr-6 ">About</a>
          </li>
          <li>
              <a href="/portfolio.html" class="mr-4 hover:underline md:mr-6 ">Portfolio</a>
          </li>
          <li>
              <a href="/blog.html" class="mr-4 hover:underline md:mr-6 ">Blog</a>
          </li>
          <li>
              <a href="/faqs.html" class="mr-4 hover:underline md:mr-6">FAQs</a>
          </li>
          <li>
              <a href="/contact.html" class="mr-4 hover:underline md:mr-6">Contact</a>
          </li>
      </ul>
      <span class="text-sm text-gray-500 sm:text-center dark:text-gray-400">© 2026 <a href="#" class="hover:underline">TINYKUBO™</a>. All Rights Reserved.</span>
  </div>
</footer>`;
}