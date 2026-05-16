function showSheet(name) {
  document.querySelectorAll('[id^="sheet-"]').forEach(el => el.style.display='none');
  document.getElementById('sheet-' + name).style.display='';
}

$(document).ready(function() {
  $('.datatable').DataTable({
    language: {
      search: "جستجو:",
      lengthMenu: "نمایش _MENU_ ردیف",
      info: "نمایش _START_ تا _END_ از _TOTAL_ ردیف",
      paginate: { previous: "قبلی", next: "بعدی" }
    },
    order: [],
    paging: true,
    info: true
  });
});
