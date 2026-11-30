import React from 'react';
import ReleaseFrameworkScene from './ReleaseFrameworkScene';
import DevLifecycleScene from './DevLifecycleScene';

// Keys are referenced by the `scene` field on entries in src/data/experience.js.
const SCENES = {
  'release-framework': ReleaseFrameworkScene,
  'dev-lifecycle': DevLifecycleScene,
};

const ExperienceBackdrop = ({ scene }) => {
  const Scene = SCENES[scene];
  return Scene ? <Scene /> : null;
};

export default ExperienceBackdrop;
