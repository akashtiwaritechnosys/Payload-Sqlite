import { access } from "fs";

export const CustomPages = {
  slug: 'custom-pages',
  labels: {
    singular: 'Custom Page',
    plural: 'Custom Pages',
  },
  access:{
    read:()=> true,
    create:()=> true,
    update:()=> true,
    delete:()=> true,
  },
  fields: [
    {
      name: 'name',
      label: 'Name',
      type: 'text',
      required: true,
    },
    {
        name: 'slug',
        label : 'Slug',
        type : 'text',
        required : true,
    },
    {
        name : 'layout',
        label : 'Layout',
        type : 'blocks',
        blocks: [
            
        ],

    }
  ],
}
