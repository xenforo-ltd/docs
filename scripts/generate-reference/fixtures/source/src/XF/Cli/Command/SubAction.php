<?php

namespace XF\Cli\Command;

class SubAction extends AbstractCommand
{
	protected function configure()
	{
		$this->setName('xf:sub-action')->setHidden(true);
	}
}
