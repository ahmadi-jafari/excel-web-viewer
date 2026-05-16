var currentSheet = null;
var currentTable = null;

function showSheet(name) {
  document.querySelectorAll('.sheet-tab-content').forEach(el => el.classList.remove('active'));
  document.getElementById('sheet-' + name).classList.add('active');
  
  document.querySelectorAll('[data-sheet]').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.sheet === name) {
      btn.classList.add('active');
    }
  });
}

function initializeDataTable(selector) {
  $(selector).DataTable({
    language: {
      search: "Search:",
      lengthMenu: "Show _MENU_ rows",
      info: "Showing _START_ to _END_ of _TOTAL_ rows",
      paginate: { previous: "Previous", next: "Next" },
      zeroRecords: "No matching records found",
      infoEmpty: "Showing 0 to 0 of 0 rows",
      infoFiltered: "(filtered from _MAX_ total rows)"
    },
    order: [],
    paging: true,
    info: true,
    searchable: true,
    pageLength: 10
  });
}

$(document).ready(function() {
  $('#currentYear').text(new Date().getFullYear());
  
  var isDarkMode = localStorage.getItem('darkMode') === 'true';
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
    $('#themeIcon').removeClass('fa-moon').addClass('fa-sun');
    $('#themeIconNav').removeClass('fa-moon').addClass('fa-sun');
  }
  
  $('#sidebarToggle, #themeToggle, #themeToggleNav').on('click', function(e) {
    if (e.target.id === 'sidebarToggle') {
      $('#sidebar').toggleClass('active');
      $(this).find('i').toggleClass('fa-bars fa-times');
    } else if (e.target.id === 'themeToggle' || e.target.id === 'themeToggleNav') {
      toggleTheme();
    }
  });
  
  $('#fileInput').on('change', function() {
    var fileName = this.files.length > 0 ? this.files[0].name : 'No file selected';
    $(this).next('.custom-file-label').text(fileName);
  });
  
  $('#uploadForm').on('submit', function(e) {
    var fileInput = $('#fileInput');
    if (fileInput.val() === '') {
      e.preventDefault();
      alert('Please select a file to upload');
      return false;
    }
  });
  
  $('#searchTable').on('keyup', function() {
    var searchValue = $(this).val().trim().toLowerCase();
    
    if (currentTable) {
      currentTable.search(searchValue).draw();
    }
  });
  
  if ($('#dataTable').length) {
    initializeDataTable('#dataTable');
  }
  
  $('.sheet-tab-content').each(function() {
    var tableId = $(this).find('table').attr('id');
    if (tableId && $('#' + tableId).length) {
      initializeDataTable('#' + tableId);
      if ($(this).hasClass('active')) {
        currentTable = $('#' + tableId).DataTable();
      }
    }
  });
});

function toggleTheme() {
  var isDarkMode = document.body.classList.toggle('dark-mode');
  localStorage.setItem('darkMode', isDarkMode);
  
  if (isDarkMode) {
    $('#themeIcon').removeClass('fa-moon').addClass('fa-sun');
    $('#themeIconNav').removeClass('fa-moon').addClass('fa-sun');
  } else {
    $('#themeIcon').removeClass('fa-sun').addClass('fa-moon');
    $('#themeIconNav').removeClass('fa-sun').addClass('fa-moon');
  }
}

function loadDocument(filename, element) {
  document.querySelectorAll('.document-link').forEach(link => {
    link.classList.remove('active');
  });
  element.classList.add('active');
  
  alert('Would load document: ' + filename);
}

document.querySelectorAll('[data-sheet]').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var sheetName = this.dataset.sheet;
    currentSheet = sheetName;
    currentTable = $('#' + 'table-' + sheetName).DataTable();
    document.querySelectorAll('.sheet-tab-content').forEach(el => {
      el.classList.remove('active');
    });
    document.getElementById('sheet-' + sheetName).classList.add('active');
  });
});
