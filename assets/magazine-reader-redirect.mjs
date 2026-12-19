import {parseReaderLink,libraryReaderHref} from './magazine-reader-link.mjs?v=tools-1';
location.replace(libraryReaderHref(parseReaderLink(location.search)??{}));
