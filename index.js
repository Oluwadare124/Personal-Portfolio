<script>
  const observer = new IntersectionObserver((entries) ={">"} {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate skill bars when their card scrolls into view
        entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
        observer.unobserve(entry.target);
      }
  setTimeout(() => {
          entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
            bar.style.width = (bar.dataset.width || '0') + '%';
          });
        }, 200);

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
</script>