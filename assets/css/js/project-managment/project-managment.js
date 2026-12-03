
    document.addEventListener("DOMContentLoaded", () => {
      const filterButtons = document.querySelectorAll(".anirban_portfolio_project_section_filter_btn");
      const projectCards = document.querySelectorAll(".anirban_portfolio_project_section_card");

      filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          // Active button switch
          filterButtons.forEach((b) => b.classList.remove("is_active"));
          btn.classList.add("is_active");

          const filterValue = btn.getAttribute("data-filter").toLowerCase();

          // Card filtering logic
          projectCards.forEach((card) => {
            const categories = card.getAttribute("data-category").toLowerCase().split(" ");
            
            if (filterValue === "all" || categories.includes(filterValue)) {
              card.classList.remove("is_hidden");
            } else {
              card.classList.add("is_hidden");
            }
          });
        });
      });
    });
  