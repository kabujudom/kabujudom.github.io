import caseStudies from '../case-study/case-studies.json';

export const trafficCaseStudySlug = 'traffic-anomaly-detection';
export const trafficDemoUrl = 'https://kabu-thesis.streamlit.app/';

const mlModelBackdoorSlug = 'ml-model-backdoor';

export const mlModelBackdoorProject = {
  title: caseStudies[mlModelBackdoorSlug].title,
  github: 'https://github.com/kabujudom/ml-model-backdoor',
  externalLink: 'https://huggingface.co/spaces/kabujudom/ml-model-backdoor',
  caseStudyPath: `/projects/${mlModelBackdoorSlug}`,
};
