const socialCtx =
document.getElementById("socialChart");

new Chart(socialCtx, {

  type: "bar",

  data: {

    labels: [
      "Instagram",
      "TikTok",
      "WhatsApp",
      "Facebook",
      "YouTube"
    ],

    datasets: [{

      label: "Uso de Redes",

      data: [25, 28, 24, 8, 5],

      backgroundColor: [
        "#ec4899",
        "#38bdf8",
        "#10b981",
        "#6366f1",
        "#f59e0b"
      ],

      borderRadius: 12

    }]
  },

  options: {

    plugins: {

      legend: {
        labels: {
          color: "white"
        }
      }

    },

    scales: {

      x: {
        ticks: {
          color: "white"
        }
      },

      y: {
        ticks: {
          color: "white"
        }
      }

    }

  }

});

const buyCtx =
document.getElementById("buyChart");

new Chart(buyCtx, {

  type: "doughnut",

  data: {

    labels: [
      "Sí",
      "Rara vez",
      "Nunca"
    ],

    datasets: [{

      data: [70, 20, 10],

      backgroundColor: [
        "#38bdf8",
        "#ec4899",
        "#334155"
      ]

    }]
  },

  options: {

    plugins: {

      legend: {
        labels: {
          color: "white"
        }
      }

    }

  }

})
