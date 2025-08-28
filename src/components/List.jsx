import React from 'react';
import Article from './Article';
import Video from './Video';
import withHighlight from './withHighlight';

const ArticleWithHighlight = withHighlight(Article);
const VideoWithHighlight = withHighlight(Video);

export default function List(props) {
  return props.list.map((item, i) => {
    switch (item.type) {
      case 'video':
        return <VideoWithHighlight key={i} {...item} />;
      case 'article':
        return <ArticleWithHighlight key={i} {...item} />;
      default:
        return null;
    }
  });
}
