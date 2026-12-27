<?php

namespace XF\Cli\Command\AddOn;

use XF\Cli\Command\AbstractCommand;

abstract class AbstractSetupStep extends AbstractCommand
{
	protected function configure()
	{
		$command = $this->getStepType();

		$this
			->setName('xf-addon:' . $command . '-step')
			->setDescription('Runs a step.')
			->addArgument('id', InputArgument::REQUIRED, 'Add-on ID');

		$this->getCommandArguments();
	}
}
