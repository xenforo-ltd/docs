<?php

namespace XF\Cli\Command\Development;

class ExportPhrases extends AbstractExportCommand
{
	protected function getContentTypeDetails()
	{
		return [
			'name' => 'phrases',
			'command' => 'phrases',
			'entity' => 'XF:Phrase',
		];
	}
}
