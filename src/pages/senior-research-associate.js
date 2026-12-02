import * as React from "react";
import { graphql, Link } from "gatsby";
import Layout from "../components/layout";
import Nav from "../components/nav";
import Seo from "../components/seo";
import { BLOCKS, INLINES, MARKS } from "@contentful/rich-text-types";
import { Container, Row, Col } from "react-bootstrap";
import "../components/gridder.css";
import { renderRichText } from "gatsby-source-contentful/rich-text"
import ReactMarkdown from "react-markdown";

const SeniorResearchAssociate = ({ data }) => {
  const pageData = data.contentfulKLabPage;

  return (
    <Layout>
      <Container fluid id="research-associate-header">
        <div className="background"></div>

      </Container>
      <Container fluid id="research-associate">
        <Container>
          <Row className="justify-content-center">
          {pageData.kLabContents
              .filter((content) => content.__typename === "ContentfulKLabContent")
              .map((content) => (
                <>
                  <Col xs={12} sm={8}>
                    <div key={content.id}>
                      {content.body && <p>{renderRichText(content.body)}</p>}
                    </div>
                  </Col>
                  </>
          ))}
          </Row>
        </Container>
      </Container>
    </Layout>
  );
};

export const Head = () => <Seo title="Senior Research Associate" />;

export default SeniorResearchAssociate;

export const query = graphql`
  query SeniorResearchAssociateQuery {
    contentfulKLabPage(slug: { eq: "senior-research-associate" }) {
      id
      title
      slug
      kLabContents {
        __typename
        ... on ContentfulKLabContent {
          id
          title
          body {
            raw
          }
        }
        ... on ContentfulHero {
          id
          title
          body {
            raw
          }
          sideButton {
            sideButton
          }
          sideImage {
            file {
              url
            }
          }
        }
        ... on ContentfulPersonItem {
          id
          name
          title
          biography {
            raw
          }
        }
        ... on ContentfulPublicationItem {
          id
          title
          url
          authors
        }
        ... on ContentfulKLabJob {
          id
          title
          jobDescription {
            raw
          }
          callToAction
        }
        ... on ContentfulNewsOrEvent {
          id
          title
          description {
            raw
          }
          image {
            url
          }
        }
        ... on ContentfulContentInitiative {
          id
          title
          tagline {
            tagline
          }
          initiativeDescription {
            raw
          }
          papers {
            raw
          }
        }
      }
    }
  }
`;
