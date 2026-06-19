import * as d3 from "d3";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import * as React from "react";
import { useInView } from "react-intersection-observer";

type ViewMode = "human" | "machine";

type DetailedCard = {
  id: number;
  title: string;
  shortDesc: string;
  humanDesc: string;
  machineDesc: string;
  codeSnippet: string;
};

const detailedCards: DetailedCard[] = [
  {
    id: 1,
    title: "Learning Approach",
    shortDesc: "How information is processed and retained",
    humanDesc:
      "Humans learn in a sparse, fragmented, and incremental manner. We can pick up information in bits and pieces, often in a seemingly random order, yet still form coherent understanding.",
    machineDesc:
      "Neural networks learn through complete, disciplined, batch processing. They must process the entire training dataset in structured epochs, with each sample used for both forward and backward propagation.",
    codeSnippet: `# Neural Network Training Loop
for epoch in range(num_epochs):
    for batch in data_loader:
        # Process EVERY sample in dataset
        inputs, targets = batch
        outputs = model(inputs)
        loss = criterion(outputs, targets)
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()`,
  },
  {
    id: 2,
    title: "Knowledge Acquisition",
    shortDesc: "How new information is gathered",
    humanDesc:
      "Humans can quickly browse content, extract key information, and focus only on what's relevant. We naturally filter out noise and prioritize important details.",
    machineDesc:
      "Neural networks require carefully curated, engineered data. They process all information with equal weight initially, requiring extensive training to learn which features are important.",
    codeSnippet: `# Data Engineering Process
def prepare_training_data(raw_data):
    # Extensive preprocessing required
    cleaned_data = clean_data(raw_data)
    engineered_features = extract_features(cleaned_data)
    normalized_data = normalize(engineered_features)
    return DataLoader(normalized_data, batch_size=32)`,
  },
  {
    id: 3,
    title: "Abstraction Ability",
    shortDesc: "How concepts are generalized",
    humanDesc:
      "Humans excel at generalizing from minimal examples. We can see one or two instances of a concept and immediately apply it to new situations.",
    machineDesc:
      "Neural networks need extensive examples to form generalizations. They require many variations of similar inputs to develop robust representations.",
    codeSnippet: `# Data Augmentation to Help Generalization
def augment_training_data(images, labels):
    augmented_images = []
    augmented_labels = []
    
    for image, label in zip(images, labels):
        # Create MANY variations of same example
        augmented_images.append(image)
        augmented_images.append(flip(image))
        augmented_images.append(rotate(image))
        augmented_images.append(add_noise(image))
        # ...and so on
        
        augmented_labels.extend([label] * 4)
        
    return augmented_images, augmented_labels`,
  },
  {
    id: 4,
    title: "Resource Consumption",
    shortDesc: "Energy and time requirements",
    humanDesc:
      "Human learning is relatively efficient in terms of energy and time. We can learn significant concepts with minimal exposure and retain them for long periods.",
    machineDesc:
      "Neural network training is time-consuming, energy-intensive, and storage-heavy. Training large models can take weeks and consume enormous computational resources.",
    codeSnippet: `# Resource Requirements
"""
GPT-3 Training Stats:
- 175 billion parameters
- Trained on 45TB of text data
- Training cost: ~$4.6 million
- Energy consumption: ~1,287 MWh
- Carbon footprint: ~552 tons of CO2
- Training time: weeks on supercomputer clusters
"""

# Even smaller models are resource-intensive
model = Transformer(
    layers=12,
    hidden_size=768,
    num_heads=12
)  # Still requires significant GPU time`,
  },
];

const resourceData = [
  { category: "Time", human: 20, machine: 85, label: "Training Time" },
  { category: "Energy", human: 15, machine: 90, label: "Energy Consumption" },
  { category: "Storage", human: 25, machine: 80, label: "Storage Requirements" },
  { category: "Flexibility", human: 85, machine: 30, label: "Learning Flexibility" },
  { category: "Generalization", human: 80, machine: 40, label: "Few-Shot Learning" },
];

const navLinks = [
  { href: "#overview", label: "Overview" },
  { href: "#comparison", label: "Comparison" },
  { href: "#action", label: "In Action" },
  { href: "#details", label: "Details" },
  { href: "#resources", label: "Resources" },
  { href: "#future", label: "Future" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function HeroSection({
  viewMode,
  toggleViewMode,
}: {
  viewMode: ViewMode;
  toggleViewMode: () => void;
}) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: false });

  return (
    <section className="hero-section" id="overview" ref={ref}>
      <motion.div
        className="hero-content"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeUp}
      >
        <h1 className="hero-title">
          The Learning Gap: Human Minds vs Neural Networks
        </h1>
        <p className="hero-subtitle">
          Exploring the fundamental differences between how humans learn and how
          neural networks process information
        </p>

        <div className="hero-toggle-container">
          <button
            className={`hero-toggle-button ${viewMode}`}
            onClick={toggleViewMode}
            type="button"
          >
            <span className="toggle-label human">Human Learning</span>
            <span className="toggle-switch">
              <span className="toggle-indicator" />
            </span>
            <span className="toggle-label machine">Machine Learning</span>
          </button>
        </div>

        <div className="hero-visualization">
          {viewMode === "human" ? (
            <div className="human-learning-visual">
              <div className="brain-container">
                <div className="brain-highlight pulse" />
                <div className="brain-highlight pulse delay-1" />
                <div className="brain-highlight pulse delay-2" />
                <div className="knowledge-fragment fragment-1">Concept A</div>
                <div className="knowledge-fragment fragment-2">Concept B</div>
                <div className="knowledge-fragment fragment-3">Concept C</div>
              </div>
            </div>
          ) : (
            <div className="machine-learning-visual">
              <div className="network-container">
                <div className="data-flow" />
                <div className="epoch-counter">Epoch: 1/10</div>
                <div className="network-layer layer-1" />
                <div className="network-layer layer-2" />
                <div className="network-layer layer-3" />
              </div>
            </div>
          )}
        </div>

        <div className="hero-scroll-indicator">
          <span>Scroll to explore</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </motion.div>
    </section>
  );
}

function ComparisonSection({ viewMode }: { viewMode: ViewMode }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: false });

  return (
    <section className="comparison-section" id="comparison" ref={ref}>
      <motion.div
        className="section-container"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeUp}
      >
        <h2 className="section-title">
          Two Fundamentally Different Learning Approaches
        </h2>
        <div className="comparison-container">
          <div
            className={`comparison-side human-side ${
              viewMode === "human" ? "active" : ""
            }`}
          >
            <h3>Human Learning</h3>
            <div className="comparison-visual">
              <div className="book-visual">
                <div className="page page-1">
                  <div className="highlight" />
                  <div className="text-line" />
                  <div className="text-line" />
                </div>
                <div className="page page-2">
                  <div className="text-line" />
                  <div className="highlight" />
                  <div className="text-line" />
                </div>
                <div className="page page-3">
                  <div className="text-line" />
                  <div className="text-line" />
                  <div className="highlight" />
                </div>
              </div>
            </div>
            <ul className="comparison-points">
              <li>
                <span className="point-title">Sparse & Fragmented</span>
                Humans learn in bits and pieces, focusing on what matters most
              </li>
              <li>
                <span className="point-title">Selective Attention</span>
                We can browse highlights and extract key information quickly
              </li>
              <li>
                <span className="point-title">Generalization</span>
                Can form abstract concepts from minimal examples
              </li>
              <li>
                <span className="point-title">Resource Efficient</span>
                Learning requires relatively little time and energy
              </li>
            </ul>
          </div>

          <div className="comparison-divider">VS</div>

          <div
            className={`comparison-side machine-side ${
              viewMode === "machine" ? "active" : ""
            }`}
          >
            <h3>Neural Network Learning</h3>
            <div className="comparison-visual">
              <div className="dataset-visual">
                {Array.from({ length: 6 }, (_, index) => (
                  <div
                    className="data-item"
                    key={index}
                    style={{ animationDelay: `${index * 0.2}s` }}
                  />
                ))}
                <div className="epoch-label">Epoch 1/10</div>
              </div>
            </div>
            <ul className="comparison-points">
              <li>
                <span className="point-title">Complete & Disciplined</span>
                Must process entire training dataset repeatedly
              </li>
              <li>
                <span className="point-title">Comprehensive Processing</span>
                Requires carefully curated, engineered data
              </li>
              <li>
                <span className="point-title">Extensive Examples</span>
                Needs many examples to form generalizations
              </li>
              <li>
                <span className="point-title">Resource Intensive</span>
                Time-consuming, energy-intensive, storage-heavy
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function VisualMetaphorSection({ viewMode }: { viewMode: ViewMode }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: false });
  const isHuman = viewMode === "human";

  return (
    <section className="visual-metaphor-section" id="action" ref={ref}>
      <motion.div
        className="section-container"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeUp}
      >
        <h2 className="section-title">
          Learning in Action: A Visual Comparison
        </h2>
        <div className="metaphor-container">
          <div className="metaphor-animation">
            {isHuman ? (
              <div className="human-learning-animation">
                <div className="book-stack">
                  <div className="book book-1" />
                  <div className="book book-2" />
                  <div className="book book-3" />
                </div>
                <div className="human-figure">
                  <div className="human-head">
                    <div className="thought-bubble">
                      <span className="thought-fragment">Key insight!</span>
                    </div>
                  </div>
                  <div className="human-body" />
                </div>
                <div className="open-book">
                  <div className="page-content">
                    <div className="text-line" />
                    <div className="text-line highlight" />
                    <div className="text-line" />
                    <div className="text-line" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="machine-learning-animation">
                <div className="dataset-container">
                  <div className="dataset-label">Complete Dataset</div>
                  <div className="data-blocks">
                    {Array.from({ length: 20 }, (_, index) => (
                      <div
                        className="data-block"
                        key={index}
                        style={{
                          animationDelay: `${index * 0.1}s`,
                          backgroundColor:
                            index % 5 === 0
                              ? "var(--highlight-color)"
                              : "var(--machine-color)",
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div className="network-processing">
                  <div className="network-layer input-layer" />
                  <div className="network-connections" />
                  <div className="network-layer hidden-layer" />
                  <div className="network-connections" />
                  <div className="network-layer output-layer" />
                </div>
                <div className="epoch-counter-large">
                  <div className="epoch-label">EPOCH</div>
                  <div className="epoch-number">1/10</div>
                  <div className="progress-bar">
                    <div className="progress-fill" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="metaphor-explanation">
            <h3>{isHuman ? "Selective & Efficient" : "Complete & Methodical"}</h3>
            <p>
              {isHuman
                ? "Humans naturally focus on the most relevant information, skipping what's unnecessary. We can quickly browse a book, extract key insights, and form new connections without processing every word."
                : "Neural networks must methodically process every single piece of data in the training set, multiple times through complete epochs. This comprehensive approach requires significant computational resources and time."}
            </p>
            <div className="efficiency-meter">
              <div className="meter-label">Resource Efficiency</div>
              <div className="meter-bar">
                <div
                  className="meter-fill"
                  style={{
                    width: isHuman ? "80%" : "30%",
                    backgroundColor: isHuman
                      ? "var(--human-color)"
                      : "var(--machine-color)",
                  }}
                />
              </div>
              <div className="meter-value">{isHuman ? "High" : "Low"}</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function DetailedExplanationSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: false });
  const [expandedId, setExpandedId] = React.useState<number | null>(null);

  return (
    <section className="detailed-explanation-section" id="details" ref={ref}>
      <motion.div
        className="section-container"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeUp}
      >
        <h2 className="section-title">Understanding the Differences in Detail</h2>
        <p className="section-description">
          Explore the key differences between human learning and neural network
          learning through these interactive cards. Click on each card to learn
          more.
        </p>
        <div className="explanation-cards">
          {detailedCards.map((card) => {
            const expanded = expandedId === card.id;
            return (
              <motion.div
                className={`explanation-card ${expanded ? "expanded" : ""}`}
                key={card.id}
                onClick={() => setExpandedId(expanded ? null : card.id)}
                animate={{ height: expanded ? 320 : 120 }}
                transition={{ duration: 0.4 }}
              >
                <div className="card-header">
                  <div>
                    <h3>{card.title}</h3>
                    <p className="card-short-desc">{card.shortDesc}</p>
                  </div>
                  <span className="expand-icon">{expanded ? "-" : "+"}</span>
                </div>

                {expanded && (
                  <div className="card-expanded-content">
                    <div className="comparison-columns">
                      <div className="human-column">
                        <h4>Human Learning</h4>
                        <p>{card.humanDesc}</p>
                      </div>
                      <div className="machine-column">
                        <h4>Neural Network</h4>
                        <p>{card.machineDesc}</p>
                      </div>
                    </div>
                    <div className="code-snippet">
                      <h4>Technical Example</h4>
                      <pre>
                        <code>{card.codeSnippet}</code>
                      </pre>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

function ResourceComparisonSection() {
  const chartRef = React.useRef<SVGSVGElement | null>(null);
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: false });

  React.useEffect(() => {
    if (!inView || !chartRef.current) return;

    const margin = { top: 30, right: 80, bottom: 50, left: 80 };
    const width = 600 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    const svg = d3.select(chartRef.current);
    svg.selectAll("*").remove();

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3
      .scaleBand()
      .domain(resourceData.map((d) => d.category))
      .range([0, width])
      .padding(0.3);

    const y = d3.scaleLinear().domain([0, 100]).range([height, 0]);
    const xFor = (category: string) => x(category) ?? 0;
    const barWidth = x.bandwidth() / 2;

    g.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x));

    g.append("g").call(d3.axisLeft(y).ticks(5));

    g.selectAll(".human-bar")
      .data(resourceData)
      .enter()
      .append("rect")
      .attr("class", "human-bar")
      .attr("x", (d) => xFor(d.category) - barWidth / 2)
      .attr("y", height)
      .attr("width", barWidth)
      .attr("height", 0)
      .attr("fill", "var(--human-color)")
      .transition()
      .duration(1000)
      .attr("y", (d) => y(d.human))
      .attr("height", (d) => height - y(d.human));

    g.selectAll(".machine-bar")
      .data(resourceData)
      .enter()
      .append("rect")
      .attr("class", "machine-bar")
      .attr("x", (d) => xFor(d.category) + barWidth / 2)
      .attr("y", height)
      .attr("width", barWidth)
      .attr("height", 0)
      .attr("fill", "var(--machine-color)")
      .transition()
      .duration(1000)
      .delay(300)
      .attr("y", (d) => y(d.machine))
      .attr("height", (d) => height - y(d.machine));

    g.selectAll(".resource-label")
      .data(resourceData)
      .enter()
      .append("text")
      .attr("class", "resource-label")
      .attr("x", (d) => xFor(d.category) + x.bandwidth() / 2)
      .attr("y", height + 40)
      .attr("text-anchor", "middle")
      .attr("font-size", "12px")
      .text((d) => d.label);

    g.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", -60)
      .attr("x", -height / 2)
      .attr("text-anchor", "middle")
      .attr("font-size", "14px")
      .text("Resource Intensity (%)");

    const legend = g
      .append("g")
      .attr("transform", `translate(${width - 120},0)`);

    legend
      .append("rect")
      .attr("width", 15)
      .attr("height", 15)
      .attr("fill", "var(--human-color)");
    legend.append("text").attr("x", 20).attr("y", 12).text("Human Learning");
    legend
      .append("rect")
      .attr("y", 25)
      .attr("width", 15)
      .attr("height", 15)
      .attr("fill", "var(--machine-color)");
    legend
      .append("text")
      .attr("x", 20)
      .attr("y", 37)
      .text("Neural Network");
  }, [inView]);

  return (
    <section className="resource-comparison-section" id="resources" ref={ref}>
      <motion.div
        className="section-container"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeUp}
      >
        <h2 className="section-title">Resource Consumption Comparison</h2>
        <p className="section-description">
          Neural networks require significantly more resources than human
          learning across multiple dimensions. This visualization compares the
          relative resource intensity between the two learning approaches.
        </p>
        <div className="chart-container">
          <svg
            className="resource-chart"
            height="400"
            ref={chartRef}
            width="600"
          />
        </div>
        <div className="resource-explanation">
          <div className="resource-card">
            <h3>Developer Impact</h3>
            <p>
              The resource-intensive nature of neural network training has
              significant impacts on development:
            </p>
            <ul>
              <li>
                <strong>Time Constraints:</strong> Long training cycles slow
                down development and iteration
              </li>
              <li>
                <strong>Cost Barriers:</strong> High computational requirements
                create financial obstacles
              </li>
              <li>
                <strong>Environmental Concerns:</strong> Energy consumption
                raises sustainability questions
              </li>
              <li>
                <strong>Motivation Challenges:</strong> Lengthy training
                processes can erode developer motivation
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function ConclusionSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: false });

  return (
    <section className="conclusion-section" id="future" ref={ref}>
      <motion.div
        className="section-container"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeUp}
      >
        <h2 className="section-title">Future Directions: Bridging the Gap</h2>
        <div className="conclusion-content">
          <div className="thought-experiment">
            <h3>What if neural networks could learn like humans?</h3>
            <p>
              Imagine a future where neural networks could adopt the efficiency
              of human learning: selective attention to important information,
              sparse and incremental knowledge acquisition, and the ability to
              generalize from minimal examples.
            </p>
            <div className="future-possibilities">
              <div className="possibility-card">
                <h4>Sparse Training</h4>
                <p>
                  Research into sparse training methods that focus computational
                  resources on the most important parts of the data, similar to
                  human attention mechanisms.
                </p>
              </div>
              <div className="possibility-card">
                <h4>Incremental Learning</h4>
                <p>
                  Developing models that can continuously learn from new data
                  without requiring complete retraining, mimicking human
                  incremental learning.
                </p>
              </div>
              <div className="possibility-card">
                <h4>Few-Shot Learning</h4>
                <p>
                  Advancing few-shot learning techniques that allow models to
                  generalize effectively from a small number of examples, similar
                  to human abstraction abilities.
                </p>
              </div>
            </div>
          </div>
          <div className="final-thoughts">
            <h3>Closing Thoughts</h3>
            <p>
              While neural networks have achieved remarkable results in many
              domains, their fundamental learning approach remains inefficient
              compared to human cognition. By understanding these differences,
              researchers can work toward more efficient and sustainable AI
              systems that combine the best aspects of both approaches.
            </p>
            <p>
              The future of machine learning may lie not in simply scaling up
              existing approaches, but in developing new paradigms that more
              closely mimic the efficiency and flexibility of human learning
              while maintaining the precision and scalability of computational
              methods.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Neural Learning Comparison</h3>
            <p>
              An interactive exploration of the differences between human
              learning and neural network learning approaches.
            </p>
          </div>
          <div className="footer-section">
            <h3>References</h3>
            <ul className="reference-list">
              <li>
                <a href="https://arxiv.org/abs/2005.14165">
                  Language Models are Few-Shot Learners (Brown et al., 2020)
                </a>
              </li>
              <li>
                <a href="https://arxiv.org/abs/1706.03762">
                  Attention Is All You Need (Vaswani et al., 2017)
                </a>
              </li>
              <li>
                <a href="https://arxiv.org/abs/1909.11942">
                  ALBERT: A Lite BERT for Self-supervised Learning of Language
                  Representations
                </a>
              </li>
              <li>
                <a href="https://arxiv.org/abs/2106.04554">
                  The Carbon Footprint of Machine Learning Training Will
                  Plateau, Then Shrink
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Further Reading</h3>
            <ul className="reading-list">
              <li>
                <a href="https://arxiv.org/abs/2101.03961">
                  Sparse Transfer Learning via Winning Lottery Tickets
                </a>
              </li>
              <li>
                <a href="https://arxiv.org/abs/2103.00020">
                  Scaling Laws for Neural Language Models
                </a>
              </li>
              <li>
                <a href="https://arxiv.org/abs/2102.01293">
                  The Hardware Lottery
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Neural Learning Comparison</p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const [viewMode, setViewMode] = React.useState<ViewMode>("human");
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const toggleViewMode = () =>
    setViewMode((current) => (current === "human" ? "machine" : "human"));
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div
      className={`app-container ${
        viewMode === "human" ? "human-mode" : "machine-mode"
      }`}
    >
      <header>
        <nav className={`main-nav ${mobileMenuOpen ? "menu-open" : ""}`}>
          <a className="logo" href="#overview" onClick={closeMobileMenu}>
            Neural Learning Comparison
          </a>

          <button
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((open) => !open)}
            type="button"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="nav-menu">
            <div className="nav-links">
              {navLinks.map((link) => (
                <a href={link.href} key={link.href} onClick={closeMobileMenu}>
                  {link.label}
                </a>
              ))}
            </div>
            <button
              className={`mode-toggle ${viewMode}`}
              onClick={() => {
                toggleViewMode();
                closeMobileMenu();
              }}
              type="button"
            >
              {viewMode === "human"
                ? "Switch to Machine Mode"
                : "Switch to Human Mode"}
            </button>
          </div>
        </nav>
      </header>
      <main>
        <HeroSection viewMode={viewMode} toggleViewMode={toggleViewMode} />
        <ComparisonSection viewMode={viewMode} />
        <VisualMetaphorSection viewMode={viewMode} />
        <DetailedExplanationSection />
        <ResourceComparisonSection />
        <ConclusionSection />
      </main>
      <SiteFooter />
    </div>
  );
}
