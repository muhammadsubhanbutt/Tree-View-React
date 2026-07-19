const treeData = [
  {
    id: 1,
    label: "Animals",
    children: [
      {
        id: 2,
        label: "Mammals",
        children: [
          {
            id: 3,
            label: "Dog",
          },
          {
            id: 4,
            label: "Cat",
          },
        ],
      },
      {
        id: 5,
        label: "Birds",
      },
      {
        id: 6,
        label: "Fish",
      },
    ],
  },
  {
    id: 7,
    label: "Fruits",
    children: [
      {
        id: 8,
        label: "Apple",
      },
      {
        id: 9,
        label: "Mango",
      },
      {
        id: 10,
        label: "Citrus",
        children: [
          {
            id: 11,
            label: "Orange",
          },
          {
            id: 12,
            label: "Lemon",
          },
        ],
      },
    ],
  },
  {
    id: 13,
    label: "Vehicles",
    children: [
      {
        id: 14,
        label: "Car",
      },
      {
        id: 15,
        label: "Bike",
      },
    ],
  },
  {
    id: 16,
    label: "Books",
  },
];

export default treeData;