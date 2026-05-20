export const CustomMedia = {
    slug : 'custom-media',
    labels:{
        singular : 'Custom Media',
        plural: 'Custom Media',
    },
    access:{
    read:()=> true,
    create:()=> true,
    update:()=> true,
    delete:()=> true,
  },
    upload : true,
    fields : [
        {
            name: 'alt',
            label:'Alternative Text',
            type : 'text',
            required: true,
        }
    ]
}