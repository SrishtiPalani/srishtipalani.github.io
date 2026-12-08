import React from "react";
import "../publications/publications.css";
import "./impact.css";
import { Row, Col } from "antd";
import { LinkOutlined, PlayCircleOutlined, GithubOutlined, ReadOutlined } from "@ant-design/icons";

import chatgptPluginImg from "../../../assets/tableau-chatgpt-plugin.png";
import tableauMark from "../../../assets/tableau-mark.png";
import lexaraKeynoteImg from "../../../assets/lexara-keynote.jpg";
import evalToolLogo from "../../../assets/tableau-ai-model-evaluation-tool.png";
import evalToolDemo from "../../../assets/taimetool-demo.mp4";

const linkIcons = {
  link: <LinkOutlined />,
  video: <PlayCircleOutlined />,
  github: <GithubOutlined />,
  blog: <ReadOutlined />,
};

const impact = [
  {
    id: "chatgpt-plugin",
    product: "Tableau plugin for ChatGPT",
    description:
      "Research on interactive conversational analytics shaped this plugin. Presented at Tableau Keynotes at Dreamforce 2025 and Dreamforce 2026.",
    image: chatgptPluginImg,
    imageAlt:
      "Tableau prompt suggestions in ChatGPT, such as \"Show me the Commission Model dashboard\"",
    logo: tableauMark,
    links: [
      {
        label: "Dreamforce 2025 Keynote",
        type: "video",
        url: "https://www.tableau.com/events/dreamforce-2025-keynote",
      },
      {
        label: "ChatGPT Plugin",
        type: "link",
        url: "https://openai.com/business/plugins/tableau/",
      },
    ],
  },
  {
    id: "tableau-agent-eval",
    product: "Tableau AI Model Evaluation Tool",
    description: (
      <>
        An open-source tool for testing the model behind a Tableau site&#8217;s
        AI features. It runs test suites with known-good answers against
        Tableau Agent in Authoring, Prep, and Dashboards, then scores the
        responses. Built on{" "}
        <a
          href="https://www.tableau.com/research/publications/lexara-user-centered-toolkit-evaluating-large-language-models-conversational"
          target="_blank"
          rel="noreferrer"
        >
          Lexara
        </a>
        , my research on evaluating LLMs for conversational visual analytics.
        Announced at Tableau Conference 2026.
      </>
    ),
    image: lexaraKeynoteImg,
    imageAlt:
      "Introducing Lexara on stage at Tableau Conference 2026",
    video: evalToolDemo,
    videoLabel: "Demo of the Tableau AI Model Evaluation Tool",
    logo: evalToolLogo,
    links: [
      {
        label: "GitHub",
        type: "github",
        url: "https://github.com/tableau/Tableau-AI-Model-Evaluation-Tool",
      },
      {
        label: "Blog",
        type: "blog",
        url: "https://www.tableau.com/blog/practical-guide-tableau-ai-model-evaluation-tool",
      },
      {
        label: "Tableau Conference 2026",
        type: "video",
        url: "https://www.salesforce.com/plus/experience/tableau_conference_2026/series/salesforce_unified_platform_at_tableau_conference_2026/episode/episode-s1e1",
      },
    ],
  },
];

function Impact() {
  return (
    <section className="publications-section">
      <h2 className="publications-heading">
        Featured <span className="info-name">Product Impact</span>
      </h2>
      <p className="publications-subtitle">
        Research that shipped into products people use every day.
      </p>
      <Row gutter={[24, 24]} className="publications-grid">
        {impact.map((item) => (
          <Col key={item.id} xs={24} sm={12} lg={6}>
            <div className="impact-card">
              {item.video && (
                <div className="impact-img-link">
                  <div className="impact-img-wrap">
                    <video
                      src={item.video}
                      poster={item.image}
                      aria-label={item.videoLabel}
                      className="impact-img impact-video"
                      controls
                      playsInline
                      preload="none"
                    />
                  </div>
                </div>
              )}
              {item.image && !item.video && (
                <a
                  href={item.links[0].url}
                  target="_blank"
                  rel="noreferrer"
                  className="impact-img-link"
                >
                  <div className="impact-img-wrap">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="impact-img"
                    />
                  </div>
                </a>
              )}
              <h3 className="pub-card-title">
                {item.logo && (
                  <img src={item.logo} alt="" className="impact-title-logo" />
                )}
                {item.product}
              </h3>
              <p className="impact-description">{item.description}</p>
              <div className="pub-card-links">
                {item.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="pub-card-link"
                  >
                    {linkIcons[link.type]} {link.label}
                  </a>
                ))}
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </section>
  );
}

export default Impact;
