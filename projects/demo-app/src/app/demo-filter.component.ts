import { Component, computed, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DftFilterComponent, DftFilterItem, DftFilterApplyModel } from 'filter-lib';
import { filter } from 'rxjs';

@Component({
  selector: 'app-demo-filter',
  standalone: true,
  imports: [CommonModule, DftFilterComponent],
  templateUrl: './demo-filter.component.html',
  styles: [],
})
export class DemoFilterComponent {
  // Sample data for demonstration
  sampleProducts = [
    {
      id: 1,
      name: 'Laptop Pro',
      category: 'Electronics',
      price: 1299,
      brand: 'TechCorp',
      inStock: true,
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      category: 'Electronics',
      price: 29,
      brand: 'TechCorp',
      inStock: false,
    },
    {
      id: 3,
      name: 'Office Chair',
      category: 'Furniture',
      price: 199,
      brand: 'ComfortCorp',
      inStock: true,
    },
    {
      id: 4,
      name: 'Standing Desk',
      category: 'Furniture',
      price: 299,
      brand: 'ErgoCorp',
      inStock: true,
    },
    {
      id: 5,
      name: 'Coffee Mug',
      category: 'Kitchen',
      price: 15,
      brand: 'DrinkCorp',
      inStock: true,
    },
    {
      id: 6,
      name: 'Smart Phone',
      category: 'Electronics',
      price: 799,
      brand: 'MobileCorp',
      inStock: true,
    },
  ];

  items: DftFilterItem[] = [
    {
      name: 'category',
      type: 'options',
      label: 'Category',
      tagLabel: 'Category',
      options: [
        { value: 'Electronics', label: 'Electronics' },
        { value: 'Furniture', label: 'Furniture' },
        { value: 'Kitchen', label: 'Kitchen' },
      ],
      optionsMultiple: true,
    },
    {
      name: 'price',
      type: 'compare',
      label: 'Price Range',
      tagLabel: 'Price',
      options: [
        { value: 'EQUAL', label: 'Equal to' },
        { value: 'GREATER', label: 'Greater than' },
        { value: 'LESS', label: 'Less than' },
        { value: 'BETWEEN', label: 'Between' },
      ],
    },
    {
      name: 'country',
      type: 'options',
      applied: false,
      appliedOrder: undefined,
      value: undefined,
      label: 'Country',
      tagLabel: 'Price',
      options: [
        { value: 'IN', label: 'India' },
        { value: 'CN', label: 'China' },
      ],
    },
    {
      name: 'state',
      parentName: 'country',
      type: 'options',
      label: 'State',
      applied: false,
      appliedOrder: undefined,
      tagLabel: 'State',
      disabled: true,
      options: [
        { value: 'WB', label: 'West Bengal', parentValue: 'IN' },
        { value: 'MH', label: 'Maharashtra', parentValue: 'IN' },
        { value: 'BJ', label: 'Beijing', parentValue: 'CN' },
        { value: 'SH', label: 'Shanghai', parentValue: 'CN' },
      ],
    },
    {
      name: 'brand',
      type: 'options',
      label: 'Brand',
      tagLabel: 'Brand',
      options: [
        { value: 'TechCorp', label: 'TechCorp' },
        { value: 'ComfortCorp', label: 'ComfortCorp' },
        { value: 'ErgoCorp', label: 'ErgoCorp' },
        { value: 'DrinkCorp', label: 'DrinkCorp' },
        { value: 'MobileCorp', label: 'MobileCorp' },
      ],
      optionsMultiple: false,
    },
    {
      name: 'inStock',
      type: 'options',
      label: 'Availability',
      tagLabel: 'Stock',
      options: [
        { value: 'true', label: 'In Stock' },
        { value: 'false', label: 'Out of Stock' },
      ],
      optionsMultiple: false,
    },
    {
      name: 'productName',
      type: 'text',
      label: 'Product Name',
      tagLabel: 'Name',
      inputLabel: 'contains',
    },
  ];
  // Filter configuration
  filterItems = signal<DftFilterItem[]>(this.items);

  private _isProcessing = false;

  // Filtered results
  filteredProducts = signal(this.sampleProducts);
  appliedFiltersList = signal<DftFilterApplyModel[]>([]);

  visibleFilterItems = this.filteredProducts();

  onFiltersApplied(filters: DftFilterApplyModel[]): void {
    console.log('🔍 Advanced Filters Applied:', filters);

    // Prevent re-entry during processing
    if (this._isProcessing) {
      console.log('⏭️ Skipping re-entrant call');
      return;
    }

    this._isProcessing = true;
    console.log('🔍 Advanced Filters Applied:', filters);

    try {
      this.appliedFiltersList.set(filters);

      // 🟢 Find selected country (if any)
      for (const [parentName, childName] of [['country', 'state']]) {
        //get the parent value from filter
        const parentValue = filters.find((filter) => filter.name === parentName)?.value;

        const childValue = filters.find((filter) => filter.name === childName)?.value;
        //get chil node
        let child = {
          ...(this.filterItems().find((item) => item.name === childName) as DftFilterItem),
        };
        let parent = structuredClone(
          this.filterItems().find((item) => item.name === parentName) as DftFilterItem
        );
        if (parentValue == undefined && child.disabled) {
          continue;
        }
        if (parentValue === child.parentValue) {
          continue;
        }
        console.log('parentValue', parentValue, child);
        if (!parentValue && (child.disabled === false || !!child.value)) {
          child = structuredClone(
            this.items.find((item) => item.name === childName) as DftFilterItem
          );
          //   this.appliedFiltersList.update((item) => item.filter((i) => i.name !== childName));
          child.applied = false;
          child.value = null;
          child.parentValue = undefined;
          child.appliedOrder = 1;
          parent = structuredClone(
            this.items.find((item) => item.name === parentName) as DftFilterItem
          );
          console.log(' child', child);
        } else if (parentValue) {
          child.disabled = false;
          child.parentValue = parentValue;
          child.appliedOrder = 1;
          child.value = null;
          child.options?.filter((option) => option.parentValue === parentValue);
        } else {
          continue;
        }
        this.filterItems.update((item) =>
          item.map((i) => {
            if (i.name === childName) {
              console.log('returning child', child);
              return child;
            }
            if (i.name === parentName) {
              return parent;
            }
            return i;
          })
        );
        console.log('Updated filter items', this.filterItems());
      }

      // Apply filtering logic
      let filtered = [...this.sampleProducts];

      this.appliedFiltersList().forEach((filter) => {
        switch (filter.name) {
          case 'category':
            const categories = Array.isArray(filter.value) ? filter.value : [filter.value];
            filtered = filtered.filter((p) => categories.includes(p.category));
            break;

          case 'brand':
            filtered = filtered.filter((p) => p.brand === filter.value);
            break;

          case 'inStock':
            console.log('is in stock', filter);
            filtered = filtered.filter((p) => p.inStock === (filter.value === 'true'));
            break;

          case 'productName':
            filtered = filtered.filter((p) =>
              p.name.toLowerCase().includes(filter.value.toLowerCase())
            );
            break;
          case 'country':
            console.log('app', filter);

            break;

          case 'state':
            break;

          case 'price':
            // Handle price comparison logic
            if (filter.value && typeof filter.value === 'object') {
              const priceFilter = filter.value;
              if (priceFilter.compareType === 'EQUAL') {
                filtered = filtered.filter((p) => p.price === Number(priceFilter.value));
              } else if (priceFilter.compareType === 'GREATER') {
                filtered = filtered.filter((p) => p.price > Number(priceFilter.value));
              } else if (priceFilter.compareType === 'LESS') {
                filtered = filtered.filter((p) => p.price < Number(priceFilter.value));
              } else if (priceFilter.compareType === 'BETWEEN') {
                const values = Array.isArray(priceFilter.value)
                  ? priceFilter.value
                  : [priceFilter.value];
                if (values.length === 2) {
                  filtered = filtered.filter(
                    (p) => p.price >= Number(values[0]) && p.price <= Number(values[1])
                  );
                }
              }
            }
            break;
        }
      });

      // check weather something has parent value
      const childFilter = this.filterItems()
        .filter((a) => a.parentName != undefined)
        .filter((ele) => filters.some((a) => a.name === ele.name));

      this.filteredProducts.set(filtered);
    } finally {
      // Reset processing flag after the current event loop
      setTimeout(() => {
        this._isProcessing = false;
      }, 0);
    }
  }
}
