import { registerBlockType } from '@wordpress/blocks';
import { blockIcon } from './block-icon';
import './style.scss';

import Edit from './edit';
import save from './save';
import deprecated from './deprecated';
import metadata from './block.json';

registerBlockType( metadata.name, {
	icon: blockIcon,
	edit: Edit,
	save,
	deprecated,
} );
