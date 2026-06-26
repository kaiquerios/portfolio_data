/**
 * Main logic for Bento Portfolio
 */

// Simulação de dados
const CONTENT_DATA = {
  "Who I Am": [
    {
      title: "Bio",
      text: "Desenvolvedor focado em interfaces minimalistas.",
      size: "large",
    },
    { title: "Local", text: "São Paulo, BR", size: "small" },
    { title: "Status", text: "Disponível", size: "medium" },
  ],
};

// Renderização básica com D3
const container = d3
  .select("#viz")
  .style("background", "#000000")
  .style("width", "100%")
  .style("height", "100%");

const grid = container.append("div").attr("class", "bento-wrapper");

function render(data) {
  const cards = grid
    .selectAll(".bento-card")
    .data(data)
    .enter()
    .append("div")
    .attr("class", (d) => `bento-card ${d.size}`);

  cards
    .append("div")
    .attr("class", "card-title")
    .text((d) => d.title);
  cards
    .append("div")
    .attr("class", "card-text")
    .text((d) => d.text);
}

render(CONTENT_DATA["Who I Am"]);
