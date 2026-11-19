export const styleGraphOfCampaign = [
    {
        selector : 'node',
        style : {
            shape : 'hexagon',
            'background-color': 'red',
            label : 'data(label)',
            'text-valign': 'center',
            'text-halign': 'center'
        }
    },
    {
        selector: 'node:selected',
        style: {
          'background-color': '#f54545',
          // 'border-width': 3,
          // 'border-color': '#222',
          'width': 35,
          'height': 35
        }
    },
    {
        selector : 'edge',
        style : {
            'curve-style' : 'bezier',
            'target-arrow-shape' : 'triangle',
            'target-arrow-color' : 'blue',
            'line-color': '#2ad0e6',
            'width' : 3,
        }
    }
]