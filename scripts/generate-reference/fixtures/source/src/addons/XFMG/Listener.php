<?php

namespace XFMG;

class Listener
{
	public static function templaterSetup(Container $container, Templater &$templater)
	{
		$class = \XF::extendClass('XFMG\Template\TemplaterSetup');
		$templaterSetup = new $class();

		$templater->addFunction('xfmg_thumbnail', [$templaterSetup, 'fnThumbnail']);
	}
}
