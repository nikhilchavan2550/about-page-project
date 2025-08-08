define([
  'knockout',
  'ojs/ojarraydataprovider',
  'ojs/ojchart',
  'ojs/ojprogress-circle',
  'ojs/ojfilmstrip',
  'ojs/ojtable'
],
  function(ko, ArrayDataProvider) {
     function AboutViewModel() {
       var self = this;

       // CTA navigation without router dependency
       self.goToApply = function() {
         try { window.location.hash = '#apply'; } catch (e) { /* no-op */ }
       };

       // Pie chart: service distribution
       self.pieSeriesValue = ko.observableArray([
         { name: 'Document Handling', items: [35] },
         { name: 'Loan Tracking', items: [25] },
         { name: 'Admin Services', items: [15] },
         { name: 'Frontend', items: [15] },
         { name: 'EMI Management', items: [10] }
       ]);

       // Bar chart: monthly throughput
       self.barGroupsValue = ko.observableArray(['Jan', 'Feb', 'Mar', 'Apr', 'May']);
       self.barSeriesValue = ko.observableArray([
         { name: 'Applications', items: [120, 140, 160, 150, 180] },
         { name: 'Approvals', items: [80, 95, 110, 105, 125] }
       ]);

       // Progress circle sample
       self.progressValue = ko.observable(76);

       // Table data provider (module overview)
       const tableData = [
         { id: 1, module: 'Document Handling', owner: 'Nikhil', status: 'Stable' },
         { id: 2, module: 'Loan Tracking', owner: 'Sahil', status: 'Stable' },
         { id: 3, module: 'Admin Services', owner: 'Ganesh', status: 'Stable' },
         { id: 4, module: 'Frontend', owner: 'Gargi', status: 'Active' },
         { id: 5, module: 'EMI Management', owner: 'Akanksha', status: 'Stable' }
       ];
       self.tableDataProvider = new ArrayDataProvider(tableData, { keyAttributes: 'id' });

       // Scroll reveal for team cards
       self._initReveal = function() {
         if (!('IntersectionObserver' in window)) {
           // Fallback: reveal all
           document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('is-visible'); });
           return;
         }
         var observer = new IntersectionObserver(function(entries) {
           entries.forEach(function(entry) {
             if (entry.isIntersecting) {
               entry.target.classList.add('is-visible');
               observer.unobserve(entry.target);
             }
           });
         }, { threshold: 0.15 });
         document.querySelectorAll('.reveal').forEach(function(el){ observer.observe(el); });
       };

       // Run after DOM is ready for the module view
       setTimeout(self._initReveal, 0);
     }
     return AboutViewModel;
   }
 );
